<p align="center">
  <img src="java-logo.svg" alt="Java" width="320" />
</p>

# Java Code Quality Guide

**Prepared by:** Amit Rupanwar

Do's, don'ts, and habits that prevent bugs, production incidents, and hard-to-maintain code. **Plain Java / JDK focus** — no Spring, JPA, or framework-specific patterns. Complements the [Java Quick Reference Guide](Java-Quick-Reference-Guide.md).

---

## Table of Contents

1. [How to use this guide](#how-to-use)
2. [Naming and readability](#naming-readability)
3. [Null safety and validation](#null-safety)
4. [Collections, generics, and objects](#collections-generics)
5. [Exceptions and error handling](#exceptions)
6. [Concurrency and threading](#concurrency)
7. [Streams, lambdas, and Optional](#streams-lambdas)
8. [OOP, APIs, and design](#oop-design)
9. [I/O, resources, and time](#io-resources)
10. [Security and data handling](#security)
11. [Logging, testing, and maintainability](#logging-testing)
12. [Money, numbers, and precision](#money-numbers)
13. [API, JSON, and external boundaries](#api-json)
14. [Performance smells](#performance)
15. [Anti-pattern quick reference](#anti-patterns)
16. [Code review checklist](#review-checklist)

---
<a id="how-to-use"></a>

## How to use this guide


Each section lists **Do** (preferred) and **Don't** (avoid) patterns. **Why it matters** explains the real-world failure mode — not just style preferences.

This guide stays **plain Java** (language + JDK). Framework topics such as Spring or JPA belong in a separate guide when added.

For language mechanics and version features, see [Java Quick Reference Guide](Java-Quick-Reference-Guide.md). For runtime bugs and iterator/hash pitfalls, see [Common pitfalls](Java-Quick-Reference-Guide.md#common-pitfalls).

---

<a id="naming-readability"></a>

## Naming and readability


### Do

- Use **clear, domain-specific names** — `expiredSessions`, not `list1`.
- Keep methods **short and single-purpose** — if you need "and" in the name, split it.
- Prefer **positive boolean names** — `isActive`, `hasPermission` (easier to read in `if` conditions).
- Use **`final`** on locals and parameters when the reference is not reassigned.
- Group related code with blank lines; extract magic numbers to **named constants**.

### Don't

- Use **abbreviations** only your team knows — `procCustOrd` ages badly.
- Hide side effects in **getter-style methods** — `getTotal()` that mutates state confuses callers.
- Nest more than **3–4 levels** without extracting a method — deep nesting hides bugs in review.
- Leave **commented-out code** in main branches — use version control instead.

### Why it matters

Unreadable code does not fail at compile time. It fails in **misunderstood requirements**, **wrong fixes during incidents**, and **fear of refactoring** — which leads to copy-paste and more bugs.

```java
// Don't — unclear intent
void p(List<String> d) {
  for (int i = 0; i < d.size(); i++) {
    if (d.get(i).length() > 0) System.out.println(d.get(i));
  }
}

// Do — readable, safe iteration
void printNonEmptyNames(List<String> names) {
  for (String name : names) {
    if (!name.isBlank()) {
      System.out.println(name);
    }
  }
}
```

---

<a id="null-safety"></a>

## Null safety and validation


### Do

- Validate **public API inputs** at boundaries — `Objects.requireNonNull`, `IllegalArgumentException`.
- Use **`Optional` for optional return values** — document absence without sentinel nulls.
- Fail **fast** at construction — invalid objects should not exist.
- Use **null-safe utilities** — `Objects.equals(a, b)`, `String.isBlank()`.
- Prefer **empty collections** over null collections in return types.

### Don't

- Return **`null` for empty collections** — callers must null-check *and* empty-check.
- Chain **`Optional.get()`** without `isPresent` / `orElse` / `orElseThrow`.
- Use **`Optional` for fields or method parameters** — adds noise; use overloads or validation instead.
- Swallow **null from external systems** — JSON, DB, and HTTP often omit fields; handle explicitly.

### Why it matters

**NullPointerException** is still one of the top production exceptions. Most NPEs are not "forgot one check" — they are **unclear contracts** about what can be absent.

```java
// Don't — caller must guess: null list or empty list?
List<Order> findOrders(Customer customer) {
  if (customer == null) return null;
  return repository.findByCustomer(customer); // might also return null
}

// Do — explicit contract
List<Order> findOrders(Customer customer) {
  Objects.requireNonNull(customer, "customer");
  return repository.findByCustomer(customer); // never null; may be empty
}

// Don't — NPE waiting to happen
String city = user.getAddress().getCity();

// Do — short-circuit absence
String city = Optional.ofNullable(user)
    .map(User::getAddress)
    .map(Address::getCity)
    .orElse("Unknown");
```

| Situation | Prefer |
|-----------|--------|
| Missing value in return | `Optional<T>` or empty collection |
| Required argument | `Objects.requireNonNull` + clear message |
| Config with default | `value != null ? value : DEFAULT` or `Optional.ofNullable` |
| DB nullable column | Map to `Optional` or explicit null object at repository boundary |

---

<a id="collections-generics"></a>

## Collections, generics, and objects


### Do

- Declare types with **interfaces** — `List<String> items = new ArrayList<>()`.
- Override **`equals` and `hashCode` together** when objects go in `HashMap` / `HashSet`.
- Use **`List.of`, `Set.of`, `Map.of`** (Java 9+) for small immutable snapshots.
- Return **unmodifiable views** when internal state must stay private — `List.copyOf`, `Collections.unmodifiableList`.
- Use **`Enum`** for fixed sets of constants — type-safe, serializable, works in `switch`.

### Don't

- Use **raw types** — `List list` loses compile-time safety.
- Modify a list **while iterating** with enhanced for — use `Iterator.remove()` or collect then remove.
- Assume **`subList` is a copy** — it is backed by the original list; changes propagate both ways.
- Put **mutable objects in `HashSet`/`HashMap`** and mutate fields used in `hashCode` — breaks lookup.
- Use **`==` for String comparison** — compares references, not content.

### Why it matters

Collection bugs often appear **only under load or specific data** — duplicate keys in `toMap`, lost set entries after mutation, subtle `ConcurrentModificationException` in production batches.

```java
// Don't — breaks HashSet after name change
class User {
  String name;
  @Override public int hashCode() { return Objects.hash(name); }
  void rename(String newName) { this.name = newName; } // hash bucket wrong
}

// Do — immutable key fields, or don't mutate while in hash collections
record User(String name) { }  // immutable — safe in Set/Map keys

// Don't — duplicate key crash
Map<String, User> byEmail = users.stream()
    .collect(Collectors.toMap(User::getEmail, u -> u));

// Do — define merge behavior
Map<String, User> byEmail = users.stream()
    .collect(Collectors.toMap(User::getEmail, u -> u, (a, b) -> a));
```

---

<a id="exceptions"></a>

## Exceptions and error handling


### Do

- Use **specific exception types** — `FileNotFoundException`, `IllegalArgumentException`, domain exceptions.
- Add **context when rethrowing** — wrap with message: `new ServiceException("Failed to load user " + id, cause)`.
- Use **try-with-resources** for anything `AutoCloseable`.
- Log **once at the boundary** — service layer or controller; avoid duplicate stack traces at every layer.
- Document **checked exceptions** on public APIs when callers must handle them.

### Don't

- Use **exceptions for normal control flow** — empty catch to branch logic.
- Catch **`Exception` or `Throwable`** unless you are a top-level handler — hides bugs.
- Leave **empty catch blocks** — silent failures cause data corruption and mystery outages.
- Throw **`Error` subclasses** for application logic — `OutOfMemoryError` is not your validation tool.
- Return **null instead of throwing** for unrecoverable errors — callers forget to check.

### Why it matters

Bad exception handling turns **5-minute root-cause analysis** into **multi-hour log archaeology**. Empty catches are especially dangerous in payment, inventory, and auth flows.

```java
// Don't — hides failure, returns wrong result
int parseAge(String input) {
  try {
    return Integer.parseInt(input);
  } catch (NumberFormatException ignored) {
    return 0; // looks like valid age
  }
}

// Do — fail fast with clear message
int parseAge(String input) {
  try {
    return Integer.parseInt(input);
  } catch (NumberFormatException e) {
    throw new IllegalArgumentException("Invalid age: " + input, e);
  }
}

// Don't — resource leak on exception
void copy(Path src, Path dest) throws IOException {
  InputStream in = Files.newInputStream(src);
  OutputStream out = Files.newOutputStream(dest);
  in.transferTo(out);
  in.close();
  out.close();
}

// Do — try-with-resources
void copy(Path src, Path dest) throws IOException {
  try (InputStream in = Files.newInputStream(src);
       OutputStream out = Files.newOutputStream(dest)) {
    in.transferTo(out);
  }
}
```

---

<a id="concurrency"></a>

## Concurrency and threading


### Do

- Prefer **`java.util.concurrent`** — `ExecutorService`, `ConcurrentHashMap`, `AtomicInteger`.
- Make shared state **immutable** or guard with **`synchronized` / locks** with clear ownership.
- Use **`volatile`** only when you understand happens-before — flag visibility, not compound operations.
- Shut down **executor services** on application stop — `shutdown()` + await termination.
- Use **virtual threads** (Java 21+) for blocking I/O at scale — keep synchronized blocks short.

### Don't

- Call **`Thread.run()`** instead of `start()` — runs in current thread, no parallelism.
- Share **`SimpleDateFormat`, `Random` (legacy), `HashMap`** across threads without synchronization.
- Hold **locks while calling external services** — DB, HTTP under lock causes deadlocks and stalls.
- Use **`parallelStream()` by default** — overhead and wrong thread pool for I/O-bound work.
- Ignore **lock ordering** — thread A locks X then Y, thread B locks Y then X → deadlock.

### Why it matters

Concurrency bugs are **non-deterministic** — they pass tests, fail in production under contention, and reproduce poorly. Race conditions cause duplicate charges, lost updates, and corrupted caches.

```java
// Don't — check-then-act race
if (!cache.containsKey(key)) {
  cache.put(key, loadExpensive(key));
}

// Do — atomic compute
cache.computeIfAbsent(key, this::loadExpensive);

// Don't — unbounded thread creation
for (Task task : tasks) {
  new Thread(() -> process(task)).start();
}

// Do — bounded pool
ExecutorService pool = Executors.newFixedThreadPool(16);
try {
  tasks.forEach(task -> pool.submit(() -> process(task)));
} finally {
  pool.shutdown();
}
```

See also: [Multithreading basics](Java-Quick-Reference-Guide.md#multithreading) and [Core deep dives](Java-Quick-Reference-Guide.md#deep-dives).

---

<a id="streams-lambdas"></a>

## Streams, lambdas, and Optional


### Do

- Use streams for **transform/filter/aggregate** pipelines — keep each step readable.
- Prefer **method references** when clearer — `User::getName` vs `u -> u.getName()`.
- Use **`Collectors.toList()`** knowing Java 16+ stream `toList()` returns unmodifiable list.
- Keep lambdas **short** — extract complex logic to named methods.
- Use **`Optional.orElseGet`** for expensive defaults — `orElse(compute())` always runs `compute()`.

### Don't

- Reuse a **stream** after a terminal operation — `IllegalStateException`.
- Use streams when a **simple loop** is clearer — especially with `break`, `return`, or multiple passes.
- Put **side effects in `map`** — use `forEach` for effects; `map` should transform.
- Use **`parallelStream()` on small lists** or I/O-bound work — often slower, wrong pool.
- Nest **optional chains** five levels deep — refactor to early returns or small methods.

### Why it matters

Streams improve readability until they don't. Over-nested pipelines hide **null handling**, **exception propagation**, and **performance** (accidental boxing, repeated stream creation in hot paths).

```java
// Don't — side effect in map
users.stream()
    .map(u -> { emailService.send(u); return u; })
    .collect(Collectors.toList());

// Do — separate transform and effect
List<User> active = users.stream().filter(User::isActive).toList();
active.forEach(emailService::send);

// Don't — orElse evaluates every time
User user = Optional.ofNullable(cache.get(id))
    .orElse(loadUserFromDatabase(id)); // DB hit even when cache hit

// Do — lazy default
User user = Optional.ofNullable(cache.get(id))
    .orElseGet(() -> loadUserFromDatabase(id));
```

---

<a id="oop-design"></a>

## OOP, APIs, and design


### Do

- **Program to interfaces** — depend on `PaymentGateway`, not `StripePaymentGateway`.
- Keep classes **focused** — single responsibility; split god classes before they block testing.
- Use **`record`** (Java 16+) for immutable DTOs and value objects.
- Use **`sealed` hierarchies** (Java 17+) when exhaustiveness matters — domain events, AST nodes.
- Prefer **composition over inheritance** — deep inheritance trees break when requirements change.
- Mark overrides with **`@Override`** — compiler catches signature drift.

### Don't

- Expose **mutable internals** — return direct reference to private `List`; caller can break invariants.
- Subclass for **code reuse only** — fragile base class problem when parent changes.
- Add **business logic to entities** that pull in infrastructure — keeps domain testable.
- Use **`public` fields** except in simple data carriers — use accessors or records.
- Confuse **identity with value equality** — mutable objects in sets/maps need stable `hashCode` fields.

### Why it matters

Poor boundaries cause **ripple changes** — one team edits a shared utility, three services break. Leaky abstractions make unit tests require databases and HTTP mocks for simple logic.

```java
// Don't — caller can clear internal state
public class Team {
  private final List<Member> members = new ArrayList<>();
  public List<Member> getMembers() { return members; }
}

// Do — defensive copy or unmodifiable view
public List<Member> getMembers() {
  return List.copyOf(members);
}

// Don't — concrete type in API
public ArrayList<User> findActiveUsers() { ... }

// Do — interface return type
public List<User> findActiveUsers() { ... }
```

---

<a id="io-resources"></a>

## I/O, resources, and time


### Do

- Use **`java.time`** — `Instant`, `ZonedDateTime`, `Duration`; store UTC in databases.
- Use **`Files.readString` / `writeString`** (Java 11+) for simple file text I/O.
- Set **timeouts** on HTTP clients and DB connections — unbounded waits tie up threads.
- Close resources with **try-with-resources** — streams, connections, locks that implement `AutoCloseable`.
- Use **`Charset` explicitly** — `StandardCharsets.UTF_8`, not platform default.

### Don't

- Use **`Date` / `Calendar`** in new code — mutable, confusing API, timezone footguns.
- Share **`SimpleDateFormat`** across threads — not thread-safe.
- Ignore **encoding** — `new String(bytes)` uses platform charset; breaks on another OS.
- Read **entire huge files into memory** without streaming — OOM on production-sized inputs.
- Compare **`LocalDateTime` across zones** without converting — "same clock time" ≠ same instant.

### Why it matters

Time and I/O bugs appear **once per timezone change**, **once per DST**, or **once per large file** — rarely in developer laptops with small test data.

```java
// Don't — ambiguous instant
LocalDateTime meeting = LocalDateTime.parse("2026-06-09T14:00");

// Do — store/transmit with zone or UTC
Instant meetingUtc = ZonedDateTime.of(2026, 6, 9, 14, 0, 0, 0, ZoneId.of("Asia/Kolkata"))
    .toInstant();

// Don't — platform default charset
String text = new String(Files.readAllBytes(path));

// Do
String text = Files.readString(path, StandardCharsets.UTF_8);
```

---

<a id="security"></a>

## Security and data handling


### Do

- Treat **all external input as untrusted** — validate length, format, and range.
- Use **`PreparedStatement`** or ORM parameter binding — never concatenate SQL.
- Store **passwords with strong adaptive hashing** — bcrypt, Argon2, PBKDF2; never plain text or MD5.
- Keep **secrets out of source code** — env vars, secret managers, not `application.properties` in git.
- Log **IDs and outcomes**, not PII or tokens — mask card numbers, omit passwords from stack traces.
- Use **`SecureRandom`** for security-sensitive tokens — not `Random` or `Math.random()`.

### Don't

- Deserialize **untrusted data** with Java serialization — remote code execution risk; prefer JSON with schema validation.
- Disable **SSL certificate verification** in production HTTP clients — "temporarily" becomes forever.
- Compare secrets with **`==`** — use constant-time comparison for tokens (`MessageDigest.isEqual`).
- Expose **internal exception messages** to end users — leak schema, paths, and versions.
- Trust **client-side validation only** — always revalidate on server.

### Why it matters

Security issues are **quality issues with legal and financial impact** — SQL injection, credential leaks, and insecure deserialization are still common in Java enterprise apps.

```java
// Don't — SQL injection
String query = "SELECT * FROM users WHERE email = '" + email + "'";

// Do — parameterized
PreparedStatement ps = conn.prepareStatement(
    "SELECT * FROM users WHERE email = ?");
ps.setString(1, email);

// Don't — secret in repo
String apiKey = "sk-live-abc123";

// Do — from environment
String apiKey = System.getenv("PAYMENT_API_KEY");
Objects.requireNonNull(apiKey, "PAYMENT_API_KEY not set");
```

---

<a id="logging-testing"></a>

## Logging, testing, and maintainability


### Do

- Write **unit tests** for business rules — fast, no network; name tests after behavior: `rejectsExpiredToken()`.
- Use **structured logging** — key-value context: userId, orderId, durationMs.
- Test **edge cases** — empty input, null boundary, max size, duplicate keys, timeout.
- Pin **JDK and dependency versions** in CI — same as production; use `-release` flag.
- Run **static analysis** — SpotBugs, Error Prone, Checkstyle, or IDE inspections in CI.

### Don't

- Log **inside tight loops** at INFO — floods disks, hides real errors, hurts performance.
- Use **`System.out.println`** in production services — no levels, no correlation, no aggregation.
- Write **tests that depend on execution order** — shared mutable state between tests.
- Mock **everything** until tests only verify mocks — integration tests catch wiring bugs.
- Skip tests with **`@Disabled` without a ticket** — they rot and ship broken code.

### Why it matters

Untested code is **legacy code the day it merges**. Poor logging turns incidents into guesswork. Teams that cannot reproduce bugs locally ship fixes that cause regressions.

```java
// Don't — string concat even when disabled
log.debug("User " + userId + " ordered " + orderId);

// Do — lazy parameterization
log.debug("User {} ordered {}", userId, orderId);

// Don't — test with no assertion
@Test
void createUser() {
  service.createUser("alice@example.com");
}

// Do — assert outcome
@Test
void createUser_persistsActiveUser() {
  User user = service.createUser("alice@example.com");
  assertThat(user.getEmail()).isEqualTo("alice@example.com");
  assertThat(user.isActive()).isTrue();
}
```

---

<a id="money-numbers"></a>

## Money, numbers, and precision


### Do

- Use **`BigDecimal` for money** — amounts, rates, tax; never `float` or `double`.
- Construct `BigDecimal` from **`String` or `valueOf(long)`** — `new BigDecimal(0.1)` is already wrong.
- Set **scale and rounding mode explicitly** — `setScale(2, RoundingMode.HALF_UP)` for currency display.
- Use **`long` for counts and IDs** when range fits — faster, no rounding surprises.
- Compare `BigDecimal` with **`compareTo`**, not `equals` — `1.0` and `1.00` differ in scale for `equals`.

### Don't

- Use **`double` for prices** — `0.1 + 0.2 != 0.3` breaks invoices and ledgers.
- Rely on **`==` for floating-point** — use epsilon compare or avoid floats entirely.
- Mix **`int` overflow** in totals — `orderCount * unitPrice` can wrap silently; use `long` or `BigDecimal`.
- Parse locale-formatted numbers with **`Double.parseDouble`** — `"1,234.56"` and `"1.234,56"` need `NumberFormat`.

### Why it matters

Financial bugs are **silent until reconciliation** — penny drift across millions of rows, wrong tax totals, and failed audits. They rarely throw exceptions; they corrupt data.

```java
// Don't — binary floating-point error
double total = 0.1 + 0.2;  // 0.30000000000000004

// Do — decimal arithmetic
BigDecimal a = new BigDecimal("0.1");
BigDecimal b = new BigDecimal("0.2");
BigDecimal total = a.add(b).setScale(2, RoundingMode.HALF_UP);  // 0.30

// Don't — equals ignores business meaning of scale
if (price.equals(otherPrice)) { ... }

// Do
if (price.compareTo(otherPrice) == 0) { ... }
```

| Type | Use for |
|------|---------|
| `int` / `long` | Counts, IDs, epoch seconds (mind overflow) |
| `double` / `float` | Science, graphics, approximate metrics — not money |
| `BigDecimal` | Currency, tax, rates, anything that must balance |

---

<a id="api-json"></a>

## API, JSON, and external boundaries


Plain Java at system edges — files, HTTP payloads, message queues, and JDBC rows entering your domain.

### Do

- Validate **at the boundary** — public methods, parsers, and importers; inner layers assume valid input.
- Use **separate types** for wire/data shape vs domain logic — `UserDto` vs `User`; map explicitly.
- Define **default values** for missing fields — `null`, absent, and empty string are three different cases.
- Version **data contracts** — additive changes preferred; breaking field renames need migration plan.
- Map **enums explicitly** — handle unknown values safely for forward compatibility.
- Use **`Instant` / ISO-8601** when exchanging timestamps — document if you use epoch millis instead.

### Don't

- Pass **raw `Map<String, Object>`** through your domain — no contract, silent type errors at runtime.
- Trust **parsed JSON/XML** without validation — libraries instantiate objects even with invalid business state.
- Leak **internal domain objects** to callers that only need a snapshot — expose DTO or immutable view.
- Change **serialized field names** without migration — breaks downstream consumers and stored payloads.
- Ignore **charset** on text payloads — always decode with explicit `Charset` (see [I/O section](#io-resources)).

### Why it matters

Most production bugs live at **system edges** — files, sockets, queues, and database rows. Core logic can be perfect while bad boundaries cause partial writes, wrong defaults, and deserialization surprises.

```java
// Don't — domain object built from untrusted input without checks
User user = objectMapper.readValue(json, User.class);
repository.save(user);

// Do — parse DTO, validate, then map to domain
UserDto dto = objectMapper.readValue(json, UserDto.class);
if (dto.email() == null || dto.email().isBlank()) {
  throw new IllegalArgumentException("email required");
}
User user = new User(dto.email(), dto.displayName());
repository.save(user);

// Don't — silent default hides bad input
record OrderRequest(String sku, int qty) {
  public int qty() { return qty == 0 ? 1 : qty; } // caller sent 0 by mistake
}

// Do — compact constructor validation (Java 16+ record)
record OrderRequest(String sku, int qty) {
  public OrderRequest {
    Objects.requireNonNull(sku, "sku");
    if (qty <= 0) throw new IllegalArgumentException("qty must be positive");
  }
}
```

---

<a id="performance"></a>

## Performance smells


Quality includes **predictable resource use**. These are not micro-optimization tips — they prevent OOM, GC storms, and outages.

### Do

- Use **`StringBuilder`** for repeated string building in loops.
- Reuse **expensive objects** when safe — `DateTimeFormatter`, compiled regex (`Pattern.compile`).
- Set **bounds** on caches, queues, and thread pools — unbounded structures mask overload until OOM.
- Stream **large files** — line-by-line or chunked; don't load multi-GB files into `byte[]`.
- Measure with **JDK tools** — JFR (`jcmd JFR.start`), heap dumps, `jstat` — before guessing.

### Don't

- Concatenate strings with **`+` in hot loops** — creates many intermediate objects.
- Autobox **`int` in tight loops** unnecessarily — `Integer` in collections is fine; hot arithmetic use primitives.
- Cache **without eviction or TTL** — unbounded `HashMap` cache → memory leak in long-running processes.
- Use **`parallelStream()` for I/O** — common fork-join pool starves CPU work and blocks on network.
- Create **`new SimpleDateFormat` / new parser per row** in hot paths — reuse immutable `DateTimeFormatter` instead.

### Why it matters

Performance defects are **quality defects at scale** — fine in dev, fatal on Black Friday. Many are code smells review can catch without profiling.

```java
// Don't — O(n²) string allocations
String csv = "";
for (Row row : rows) {
  csv += row.toCsv() + "\n";
}

// Do
StringBuilder sb = new StringBuilder(rows.size() * 64);
for (Row row : rows) {
  sb.append(row.toCsv()).append('\n');
}
String csv = sb.toString();

// Don't — unbounded cache
Map<String, byte[]> cache = new ConcurrentHashMap<>();
cache.put(key, loadHugePayload(key)); // never removed

// Do — bounded cache (JDK LinkedHashMap remove-eldest, or a cache library with max size + TTL)
Map<String, byte[]> cache = Collections.synchronizedMap(new LinkedHashMap<>(16, 0.75f, true) {
  @Override
  protected boolean removeEldestEntry(Map.Entry<String, byte[]> eldest) {
    return size() > 10_000;
  }
});
```

---

<a id="anti-patterns"></a>

## Anti-pattern quick reference


One-line reminders for code review. Details in sections above or [Common pitfalls](Java-Quick-Reference-Guide.md#common-pitfalls).

| Smell | Risk | Prefer |
|-------|------|--------|
| `double` for money | Wrong totals | `BigDecimal` + explicit scale |
| Domain object at boundary | Leaky internals, tight coupling | DTO / record + explicit mapper |
| Empty `catch` | Silent data loss | Log + rethrow or recover explicitly |
| `Optional.get()` | Crash on empty | `orElseThrow`, `ifPresent` |
| `==` on strings | Wrong comparison | `equals` |
| Raw `List` | ClassCast at runtime | `List<T>` |
| `parallelStream()` default | Pool contention | Sequential unless measured CPU win |
| Shared `SimpleDateFormat` | Corrupt dates | `java.time` formatters |
| SQL string concat | Injection | `PreparedStatement` parameters |
| Unbounded queue/cache | OOM under load | Max size + eviction |
| Secret in git | Breach | Env / secret manager |
| `System.out` in library code | No observability | SLF4J with levels |
| Test with no assert | False confidence | Assert outcome / behavior |

---

<a id="review-checklist"></a>

## Code review checklist


Use before opening a PR or during review. Not every item applies to every change — but skipped items should be intentional.

### Correctness

- [ ] Null handling defined at boundaries — no surprise NPE paths
- [ ] Collections: no modification during iteration; `equals`/`hashCode` paired if needed
- [ ] Concurrency: shared state protected or immutable
- [ ] Resources closed (try-with-resources); timeouts on external calls
- [ ] Exceptions not swallowed; errors include context

### API and design

- [ ] Return types use interfaces; mutable internals not exposed
- [ ] Method names match behavior; no hidden side effects
- [ ] Validation on public entry points; fail fast with clear messages

### Production readiness

- [ ] No secrets, tokens, or PII in logs or source
- [ ] SQL and commands parameterized; external input validated
- [ ] Money uses `BigDecimal`; no `double` for currency
- [ ] External input validated at boundary; wire types mapped to domain explicitly
- [ ] Tests cover happy path and at least one failure/edge case
- [ ] JDK/API usage matches project's `--release` target

### Readability

- [ ] New code readable without oral explanation
- [ ] Magic numbers and strings named or documented
- [ ] Complex stream/lambda chains split or commented *why*, not *what*

---

## Related guides

| Topic | Link |
|-------|------|
| Language reference, APIs, version features | [Java Quick Reference Guide](Java-Quick-Reference-Guide.md) |
| Frequent runtime bugs (table) | [Common pitfalls](Java-Quick-Reference-Guide.md#common-pitfalls) |
| Memory model, class loaders, concurrency deep dives | [Core deep dives](Java-Quick-Reference-Guide.md#deep-dives) |
| Interview-style gotchas | [Tricky questions](Java-Quick-Reference-Guide.md#tricky-questions) |

---

Back to [repository index](../README.md).
