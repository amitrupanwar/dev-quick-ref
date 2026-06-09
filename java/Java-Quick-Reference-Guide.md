<style>
@media screen {
  body { color: #111; line-height: 1.5; font-family: system-ui, Segoe UI, Roboto, sans-serif; }
  .cover-page { text-align: center; padding: 4em 1.5em 3em; margin-bottom: 1em; border-bottom: 2px solid #111; }
  .cover-page h1 { border: none; font-size: 2.2em; margin: 0.5em 0 0; padding: 0; letter-spacing: -0.02em; }
  .cover-logo { display: block; margin: 0 auto 1.25em; width: 200px; max-width: 50%; height: auto; }
  .cover-author { font-size: 1.1em; margin-top: 2.5em; color: #333; }
  h2 { border-left: 4px solid #e76f00; padding-left: 0.55em; margin-top: 1.5em; margin-bottom: 0.6em; }
  h3 { margin-top: 1em; margin-bottom: 0.4em; font-size: 1.05em; color: #222; }
  h2 + ol li, nav.print-toc ol li { margin: 0.4em 0; }
  nav.print-toc ol { margin: 0 0 1.5em 0; padding-left: 1.6em; }
  nav.print-toc a { color: #1d4ed8; text-decoration: none; }
  nav.print-toc a:hover { text-decoration: underline; }
  table { border-collapse: collapse; width: 100%; margin: 0.5em 0 1em; font-size: 0.95em; }
  th, td { border: 1px solid #444; padding: 0.4em 0.55em; vertical-align: top; }
  th { background: #e5e7eb; font-weight: 700; }
  code { font-family: Consolas, Monaco, monospace; font-size: 0.9em; }
  :not(pre) > code { background: #f3f4f6; padding: 0.12em 0.35em; border-radius: 3px; }
  pre { background: #f3f4f6; border: 1px solid #d1d5db; padding: 0.75em 1em; overflow-x: auto; border-radius: 4px; margin: 0.5em 0 1em; line-height: 1.45; color: #111; }
  pre code { background: none; padding: 0; }
  strong, b { font-weight: 700; }
}
@media print {
  @page { size: A4; margin: 14mm 14mm 14mm 14mm; }
  @page :first { margin-bottom: 14mm; }
  * { color: #000 !important; box-shadow: none !important; }
  body { background: transparent !important; }
  .cover-page { page-break-after: always; min-height: 85vh; padding-top: 20vh; border-bottom: 1pt solid #000; background: transparent !important; }
  .cover-page h1 { font-size: 22pt; }
  .cover-logo { width: 160px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .cover-author { font-size: 14pt; }
  h2 {
    border-left: 3pt solid #000; padding-left: 0.4em; font-size: 13pt;
    break-before: page; page-break-before: always; break-after: avoid; page-break-after: avoid;
  }
  h2:first-of-type, h2.no-print-break { break-before: avoid; page-break-before: avoid; }
  h3 { break-after: avoid; page-break-after: avoid; font-size: 11pt; }
  h2 + p, h2 + ul, h2 + ol, h3 + p, h3 + ul { break-before: avoid; page-break-before: avoid; }
  nav.print-toc { page-break-inside: avoid; margin-bottom: 1em; }
  nav.print-toc ol { margin: 0; padding-left: 1.6em; font-size: 9.5pt; list-style: decimal; }
  nav.print-toc a { text-decoration: none; color: #000 !important; }
  table, th, td { border: 1pt solid #000 !important; }
  th { background: #ddd !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  pre {
    border: 1pt solid #000 !important; background: #eee !important;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
    break-inside: avoid; page-break-inside: avoid; font-size: 8pt;
    white-space: pre-wrap; word-wrap: break-word;
  }
  table { break-inside: avoid; page-break-inside: avoid; font-size: 9pt; }
  a { text-decoration: underline; }
  a[href^="#"]::after { content: ""; }
}
</style>

<div class="cover-page">

<img class="cover-logo" src="java-logo.svg" alt="Java" />

<h1>Java Quick Reference Guide</h1>

<p class="cover-author"><strong>Prepared by:</strong> Amit Rupanwar</p>

</div>

---

<h2 class="no-print-break">Table of Contents</h2>

<nav class="print-toc">
<ol>
<li><a href="#introduction">Introduction</a></li>
<li><a href="#jvm-program-structure">JVM and program structure</a></li>
<li><a href="#types-operators-control">Types, operators, and control flow</a></li>
<li><a href="#strings-wrappers">Strings and wrappers</a></li>
<li><a href="#oop-basics">OOP — classes, inheritance, polymorphism</a></li>
<li><a href="#interfaces-abstract">Interfaces, abstract classes, and enums</a></li>
<li><a href="#modifiers-object-methods">Modifiers and object methods</a></li>
<li><a href="#generics">Generics (basics)</a></li>
<li><a href="#collections">Collections framework</a></li>
<li><a href="#lambdas-functional">Lambdas and functional interfaces (Java 8)</a></li>
<li><a href="#streams">Streams API (Java 8)</a></li>
<li><a href="#optional-datetime">Optional and java.time (Java 8)</a></li>
<li><a href="#exceptions-io">Exceptions and I/O</a></li>
<li><a href="#multithreading">Multithreading basics</a></li>
<li><a href="#java-version-guide">Java 9 through 26 — version guide</a></li>
<li><a href="#common-pitfalls">Common pitfalls and mistakes</a></li>
<li><a href="#quick-recipes">Quick Recipes</a></li>
<li><a href="#deep-dives">Core deep dives</a></li>
<li><a href="#tricks">Tricks and shortcuts</a></li>
<li><a href="#tricky-questions">Tricky questions (with answers)</a></li>
<li><a href="#tips">Tips</a></li>
</ol>
</nav>

---

<h2 id="introduction">Introduction</h2>

### What is Java?

**Java** is a statically typed, object-oriented language that runs on the **JVM** (Java Virtual Machine). Source code (`.java`) compiles to **bytecode** (`.class`); the JVM executes bytecode on any supported OS. The platform ships as the **JDK** (compiler + tools + libraries).

### Release model (short)

Since **Java 9**, Oracle/OpenJDK ship a **feature release every six months** (March and September). **LTS** (Long-Term Support) releases — common in production — occur every few years; non-LTS releases get short public updates.


| Version | Release | Type | Notes |
|---------|---------|------|-------|
| **8** | Mar 2014 | LTS | Lambdas, streams, `java.time` — still common in legacy code |
| **11** | Sep 2018 | LTS | First LTS after 8; HTTP client; removed Java EE from JDK |
| **17** | Sep 2021 | LTS | Sealed classes (final); pattern switch preview; strong JDK encapsulation |
| **21** | Sep 2023 | LTS | Virtual threads (final), sequenced collections |
| **25** | Sep 2025 | LTS | Current LTS — prefer for new long-lived projects |
| **26** | Mar 2026 | Current | Latest feature release (non-LTS) at time of writing |

Check [Oracle Java SE downloads](https://www.oracle.com/java/technologies/downloads/) or [Adoptium](https://adoptium.net/) for builds. **Target version** in your project (`--release 17`, Maven `maven.compiler.release`) must match APIs you use.

**Build tools (hint):** Most projects use **Maven** or **Gradle** to compile, resolve dependencies, and run tests — you rarely hand-assemble classpath JARs. Pin the same **JDK major version** in CI, Docker image, and local IDE.

```bash
# Maven — compile and test (from project root with pom.xml)
mvn -q clean test
mvn -q package                         # JAR/WAR in target/

# Gradle
gradle test
gradle build

# pom.xml / build.gradle — set language level to match runtime
# Maven: <maven.compiler.release>17</maven.compiler.release>
# Gradle: java { toolchain { languageVersion = JavaLanguageVersion.of(17) } }
```

### How this refresher is organized

1. **Core Java (through Java 8)** — OOP, collections, generics, exceptions, threads, plus Java 8 lambdas, streams, `Optional`, and `java.time`. This is the shared foundation regardless of newer releases.
2. **Java 9 → 26** — incremental **language and platform** changes per version (later sections assume you know the core).
3. **Pitfalls, recipes, deep dives, tricks, Q&A, tips** — cross-version and “why it works” material.

### Core concepts map

```
Source (.java)  →  javac  →  bytecode (.class)  →  JVM  →  native code (JIT)
                              ↓
                    Packages, classes, interfaces, enums
                              ↓
              Collections, exceptions, concurrency, I/O
                              ↓
         Java 8+: lambdas, streams, Optional, java.time
                              ↓
         Java 9+: modules, var, records, pattern matching, virtual threads, …
```

- **Everything lives in a class** — even `main` is inside a class (except **instance `main` / compact source files**, finalized in **Java 25**; preview in 21–24).
- **Reference types** vs **primitives** — wrappers (`Integer`) bridge primitives to generics/collections.
- **Immutability** — prefer where possible (`String`, `java.time`, unmodifiable collections, **records** from Java 16).

---

<h2 id="jvm-program-structure">JVM and program structure</h2>

Java separates **compile time** (javac checks types and produces bytecode) from **run time** (JVM loads classes, allocates memory, runs GC, and JIT-compiles hot code to native instructions). You ship bytecode + libraries; the JVM on the target machine does the rest.

### JDK, JRE, JVM


| Part | Role |
|------|------|
| **JVM** | Runs bytecode; memory management (heap, stack), garbage collection, JIT compilation |
| **JRE** | JVM + core libraries (historical bundle; JDK 11+ often ships as JDK only) |
| **JDK** | JRE + compiler (`javac`), tools (`jar`, `javadoc`) |

### Minimal program

```java
package com.example.app;              // Package declaration (folder path)

public class App {                    // One public class per file; name = filename
    public static void main(String[] args) {   // Entry point
        System.out.println("Hello");  // stdout
    }
}
```

```bash
javac com/example/app/App.java        # Compile to .class
java com.example.app.App              # Run (fully qualified class name)
java -cp out com.example.app.App      # With explicit classpath
```

### Packages and imports

Packages group related types and avoid name clashes (`java.util.Date` vs `java.sql.Date`). Imports are compile-time shortcuts — the fully qualified name is what the bytecode references. **`import java.util.*`** widens accidental name conflicts; prefer single-type imports in application code.

```java
import java.util.List;                // Single type
import java.util.*;                   // Whole package (avoid in production style)
import static java.lang.Math.max;      // Static import

// java.lang.* is auto-imported (String, System, Math, etc.)
```

### Classpath (short)

**Classpath** tells the JVM where to find `.class` files and JARs. At run time the **application class loader** reads this path. Wrong classpath → `ClassNotFoundException` (class not found during load) or `NoClassDefFoundError` (class was present at compile time but missing at run time). Build tools (Maven, Gradle) assemble the classpath for you; plain `java -cp` is still useful for scripts and debugging.

```bash
java -cp "lib/*;out" com.example.Main   # Windows — semicolon separator
java -cp "lib/*:out" com.example.Main   # Linux/macOS — colon separator
```

---

<h2 id="types-operators-control">Types, operators, and control flow</h2>

Java is **statically typed** — every variable has a type known at compile time. **Primitives** hold values directly; **reference types** hold a pointer-like reference to an object (or `null`). Mixing them (e.g. `int` vs `Integer`) triggers autoboxing — convenient but can hide null and performance costs in hot loops.

### Primitives and sizes


| Type | Size | Default (fields) | Literal examples |
|------|------|------------------|------------------|
| `byte` | 8 bit | 0 | `(byte) 127` |
| `short` | 16 bit | 0 | `(short) 1000` |
| `int` | 32 bit | 0 | `42`, `0xFF` |
| `long` | 64 bit | 0L | `42L` |
| `float` | 32 bit | 0.0f | `3.14f` |
| `double` | 64 bit | 0.0d | `3.14`, `1e3` |
| `char` | 16 bit Unicode | `'\u0000'` | `'A'` |
| `boolean` | JVM-dependent | `false` | `true`, `false` |

**Reference types:** classes, interfaces, arrays, enums — default `null` for **fields** only. **Local variables** have no default — the compiler requires definite assignment before use.

### Variables

```java
final int MAX = 100;                  // Constant — must assign once
int count = 0;                        // Local — no default; must init before use
```

### Operators (quick)


| Category | Operators |
|----------|-----------|
| Arithmetic | `+ - * / %` (`+` also string concat) |
| Increment | `++ --` (prefix/postfix) |
| Comparison | `== != < > <= >=` |
| Logical | `&& \|\| !` (short-circuit) |
| Bitwise | `& \| ^ ~ << >> >>>` |
| Ternary | `condition ? a : b` |
| instanceof | `obj instanceof String` — pattern matching from **Java 16** (see [version guide](#java-version-guide)) |

**`==` vs `equals`:** For objects, `==` compares **references** (same heap object?). `equals()` compares **logical equality** when the class overrides it (always override for value objects used in collections). For primitives, `==` compares values.

**Short-circuit logic:** `&&` and `||` skip the right side when the result is already known — use this for null-safe checks: `if (obj != null && obj.isValid())`.

### Control flow

```java
if (x > 0) {
    // ...
} else if (x < 0) {
    // ...
} else {
    // ...
}

for (int i = 0; i < arr.length; i++) { }     // Classic for
for (String s : list) { }                    // Enhanced for-each (Iterable / array)

int day = 3;
switch (day) {                               // Java 8: int, char, byte, short, String, enum
    case 1: System.out.println("Mon"); break;
    case 2: System.out.println("Tue"); break;
    default: System.out.println("Other");
}

while (condition) { }
do { } while (condition);                    // Runs at least once

break;    // Exit loop/switch
continue; // Next iteration
```

### Arrays

Arrays are **fixed-size**, **reference types** (even `int[]` is an object). Length is set at creation and cannot grow — use `ArrayList` when you need dynamic size. Multi-dimensional arrays are arrays of arrays (jagged rows allowed).

```java
int[] nums = { 1, 2, 3 };
int[] arr = new int[5];               // Default 0
String[][] grid = new String[3][4];
int len = arr.length;                 // Field, not method
```

**Hint:** arrays inherit `equals` from `Object` — **reference** equality, not deep content compare. Use `Arrays.equals(a, b)` for value comparison; `Arrays.deepEquals` for nested arrays.

---

<h2 id="strings-wrappers">Strings and wrappers</h2>

### String (immutable)

Every change to a `String` (`substring`, `toUpperCase`, `+`) produces a **new** object. That immutability enables the **string pool**: string literals and interned strings can be shared safely. `"hello"` may be reused; `new String("hello")` always allocates separately on the heap.

```java
String s = "hello";                   // String pool may reuse literal
String t = new String("hello");       // Always new object on heap
int n = s.length();                   // Method, not field
String sub = s.substring(1, 4);       // [begin, end)
String upper = s.toUpperCase();
boolean eq = s.equals("hello");       // Content compare — use for strings
boolean eqIgnore = s.equalsIgnoreCase("HELLO");
int cmp = s.compareTo("hello");       // Lexicographic: 0 equal, <0 less, >0 greater

String joined = String.join(", ", "a", "b", "c");
String formatted = String.format("%s = %d", "count", 42);
```

**Mutability for building strings:** concatenating in a loop with `+` creates many short-lived objects. Use **`StringBuilder`** (single-threaded, faster) or **`StringBuffer`** (synchronized, rarely needed today).

```java
StringBuilder sb = new StringBuilder();
sb.append("Hello").append(" ").append("World");
String result = sb.toString();
```

### Autoboxing and unboxing

```java
Integer boxed = 42;                   // int → Integer (autobox)
int unboxed = boxed;                  // Integer → int (unboxing)
Integer a = 100, b = 100;
Integer c = 200, d = 200;
// a == b may be true (cache -128..127); c == d is false (different objects)
```

**Null trap:** unboxing `null` `Integer` → `NullPointerException`.

---

<h2 id="oop-basics">OOP — classes, inheritance, polymorphism</h2>

**Encapsulation** hides internal state behind methods so invariants hold (e.g. age never negative). **Inheritance** models *is-a* and reuses code. **Polymorphism** lets you treat different subtypes through a common supertype; the JVM picks the **actual** method at run time (**virtual dispatch**).

### Class and object

```java
public class Person {
    private String name;                // Encapsulation — hide fields
    private int age;

    public Person(String name, int age) {   // Constructor
        this.name = name;               // this = current instance
        this.age = age;
    }

    public String getName() { return name; }   // Getter
    public void setAge(int age) {
        if (age >= 0) this.age = age;         // Validation in setter
    }

    @Override
    public String toString() {
        return name + " (" + age + ")";
    }
}

Person p = new Person("Ada", 30);     // new allocates on heap
```

### Inheritance

```java
public class Employee extends Person {
    private String dept;

    public Employee(String name, int age, String dept) {
        super(name, age);               // Must be first statement — calls parent constructor
        this.dept = dept;
    }

    @Override
    public String toString() {
        return super.toString() + " @ " + dept;
    }
}
```

- **Single inheritance** for classes — one direct superclass only.
- **`extends`** for classes; **`implements`** for interfaces.

### Polymorphism

The **reference type** (left side of assignment) decides what the compiler allows you to call. The **object type** (what `new` created) decides which **overridden** method runs at run time.

```java
Person p = new Employee("Bob", 25, "IT");   // Upcasting — valid reference type
p.getName();                                // Calls method on actual object (virtual dispatch)
// p.getDept();                             // Compile error — Person has no getDept()

Employee e = (Employee) p;                  // Downcast — ClassCastException if wrong type
if (p instanceof Employee) {
    Employee emp = (Employee) p;
}
```

### Composition vs inheritance

Inheritance couples subclasses to parent implementation — fragile if the parent changes. **Composition** (holding another object) is more flexible when you only need to *use* behaviour, not *be* a special case of something. Favour inheritance when the subtype truly satisfies the **Liskov substitution principle** (usable anywhere the parent is expected).

```java
public class Car {
    private final Engine engine = new Engine();   // Composition
}
```

### Nested and inner classes

**Nested types** group helper code with an outer class. Choose by whether the inner type needs a link to the outer **instance**.

| Kind | Syntax | Holds reference to outer? | Typical use |
|------|--------|---------------------------|-------------|
| **Static nested** | `static class Helper` | No | Builder, small utility tied to outer type |
| **Inner (non-static)** | `class Inner` | Yes — implicit `Outer.this` | Callbacks, iterators, UI handlers |
| **Local / anonymous** | inside method or `new Interface() { }` | Per rules of enclosing scope | One-off listeners; lambdas replace many anonymous classes |

**Hint:** inner classes capture `this` from the outer object — convenient but can **leak** the outer instance (e.g. long-lived listener holding an Activity/Controller). Prefer **static nested** + explicit reference when lifetime matters.

```java
public class Outer {
    private int x = 1;

    static class StaticNested {
        void demo(Outer o) { System.out.println(o.x); }  // Need explicit Outer ref
    }

    class Inner {
        void demo() { System.out.println(x); }           // Implicit access to Outer fields
    }
}
```

---

<h2 id="interfaces-abstract">Interfaces, abstract classes, and enums</h2>

An **interface** defines a **contract** (what a type can do). An **abstract class** can share **state and partial implementation** among closely related types. Since Java 8, interfaces can carry `default` and `static` methods so you can evolve APIs without breaking every implementor.

### Interface (Java 8+)

```java
public interface Drawable {
    void draw();                        // Implicitly public abstract

    default void highlight() {          // Java 8 — default implementation
        System.out.println("highlight");
    }

    static void info() {                // Java 8 — static method on interface
        System.out.println("Drawable");
    }
}

public class Circle implements Drawable {
    @Override
    public void draw() { System.out.println("circle"); }
    // highlight() inherited — can override
}
```

### Abstract class

```java
public abstract class Shape {
    protected String color;

    public abstract double area();      // Subclass must implement

    public void setColor(String color) { this.color = color; }   // Concrete method OK
}
```

| | Abstract class | Interface |
|--|----------------|-----------|
| Fields | Instance fields allowed | Only `public static final` constants (traditionally) |
| Constructors | Yes | No |
| Multiple inheritance | One class | Many interfaces |
| Use when | Shared state + partial implementation | Capability / contract |

**When to pick which:** If unrelated classes share a capability (`Comparable`, `Closeable`), use an **interface**. If a family of types shares fields and partial logic (`AbstractList`), use an **abstract class**. A class can **extend one class** and **implement many interfaces**.

**Enums** are types with a **fixed set of constants** — type-safe alternatives to int/String constants. They can hold fields, methods, and implement interfaces (useful for strategy-like behaviour per constant).

### Enum

```java
public enum Status {
    NEW, ACTIVE, CLOSED;

    public boolean isOpen() {
        return this == ACTIVE;
    }
}

Status s = Status.ACTIVE;
for (Status st : Status.values()) { }
```

**Hint:** `switch` on enums is exhaustive-friendly — compiler can warn if a constant is missing (especially with switch expressions in Java 14+). Prefer enums over `public static final int` constants for type safety.

---

<h2 id="modifiers-object-methods">Modifiers and object methods</h2>

### Access modifiers

Visibility controls **who can depend on your API**. Keep fields **private**; expose behaviour through methods. **`protected`** allows subclasses and same-package access — useful for framework extension points but tightens coupling.

| Modifier | Class | Package | Subclass | World |
|----------|-------|---------|----------|-------|
| `public` | ✓ | ✓ | ✓ | ✓ |
| `protected` | ✓ | ✓ | ✓ | |
| (default) | ✓ | ✓ | | |
| `private` | ✓ | | | |

### Other modifiers

`static` belongs to the **class**, not each instance — one copy shared by all objects. `final` on a reference means the **reference** cannot point to another object; the **object’s contents** may still change unless the object itself is immutable. `final` on a class prevents subclassing; on a method prevents overriding.

```java
public static final double PI = 3.14;   // Class constant
static int count;                       // One per class, not per instance
final List<String> ids = new ArrayList<>();  // Reference fixed; list contents can change
```

### equals, hashCode, toString

**Why together:** `HashMap` and `HashSet` first use `hashCode()` to pick a bucket, then `equals()` to compare within the bucket. If two objects are equal but hash differently, lookups fail silently (duplicate entries, “missing” keys). **`toString`** aids logging and debugging — override it on types you print.

**Contract:** if `a.equals(b)` then `a.hashCode() == b.hashCode()`. Override together when used in `HashMap` / `HashSet`.

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (o == null || getClass() != o.getClass()) return false;
    Person person = (Person) o;
    return age == person.age && Objects.equals(name, person.name);
}

@Override
public int hashCode() {
    return Objects.hash(name, age);
}

@Override
public String toString() {
    return "Person{name='" + name + "', age=" + age + "}";
}
```

Use **`Objects.equals(a, b)`** and **`Objects.hash(...)`** (Java 7+) to handle nulls safely.

### Annotations (metadata)

**Annotations** attach metadata to declarations — read at **compile time** (e.g. `@Override` checks) or **run time** via reflection (frameworks: Spring, JPA, JUnit). They do not change program logic by themselves; tools and libraries interpret them.

| Annotation | Purpose |
|------------|---------|
| `@Override` | Marks intentional override — compiler error if signature wrong |
| `@Deprecated` | Marks API as obsolete — `javac` can warn callers |
| `@FunctionalInterface` | Documents SAM interface — compiler enforces one abstract method |
| `@SuppressWarnings("unchecked")` | Silence specific compiler warnings — use narrowly, with a comment why |

```java
@Override
public String toString() { return name; }

@Deprecated(since = "2.0", forRemoval = true)
public void legacyApi() { }

// Custom annotation — retention and target control where it applies
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface Timed { }
```

**Hint:** framework magic (`@Autowired`, `@Entity`) depends on **classpath scanning** and reflection — understand startup cost and that renamed methods can break convention-based wiring.

---

<h2 id="generics">Generics (basics)</h2>

Generics let the compiler enforce **type consistency** at compile time so you avoid casts and catch bugs before run time. They do not create separate runtime classes per type argument because of **type erasure** (backward compatibility with pre-Java 5 bytecode).

**Type safety at compile time** — no need to cast; avoids `ClassCastException` at runtime.

```java
List<String> names = new ArrayList<>();
names.add("Ada");
// names.add(42);                      // Compile error
String first = names.get(0);

Map<String, Integer> scores = new HashMap<>();
scores.put("math", 95);

// Type parameters
public class Box<T> {
    private T value;
    public Box(T value) { this.value = value; }
    public T get() { return value; }
}

// Bounded type parameter
public static <T extends Comparable<T>> T max(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
}
```

**Erasure:** generics exist at compile time; at runtime `List<String>` is just `List` — cannot do `new T()` or `instanceof List<String>`. This keeps old libraries compatible but is why you sometimes need `@SuppressWarnings("unchecked")` at legacy boundaries.

**Wildcards (PECS):** *Producer **Extends**, Consumer **Super**.* A method that **reads** from a structure uses `? extends T` (you get T out). A method that **writes** into a structure uses `? super T` (you put T in). `List<?>` is read-only for arbitrary types.

```java
void copy(List<? super Integer> dest, List<? extends Integer> src) {
    for (Integer i : src) dest.add(i);
}
```

---

<h2 id="collections">Collections framework</h2>

The **Collection** hierarchy gives shared interfaces; you choose the **implementation** for access patterns and ordering. Pick by what you optimize: index access (`ArrayList`), insert/delete at ends (`LinkedList`), uniqueness (`Set`), key lookup (`Map`), or sorted order (`TreeSet`/`TreeMap` — O(log n) but requires ordering contract on keys/elements.

### Hierarchy (short)


| Interface | Common implementations | Ordered | Duplicate | Null key/element |
|-----------|-------------------------|---------|-----------|------------------|
| `List` | `ArrayList`, `LinkedList` | Yes | Yes | Allowed |
| `Set` | `HashSet`, `LinkedHashSet`, `TreeSet` | Varies | No | `HashSet` one null; `TreeSet` no null |
| `Queue` | `LinkedList`, `PriorityQueue` | Yes | Varies | Varies |
| `Map` | `HashMap`, `LinkedHashMap`, `TreeMap` | Key order varies | Keys unique | `HashMap` one null key |

### List and Set

**ArrayList** — backed by array; amortized O(1) append; O(1) indexed get; slow middle insert/remove. **LinkedList** — doubly linked nodes; fast head/tail ops; slow random access. **HashSet** — hash table; no order; O(1) average add/contains. **TreeSet** — red-black tree; sorted or comparator order; O(log n).

```java
List<String> list = new ArrayList<>();    // Fast random access
list.add("a");
list.get(0);
list.size();
list.remove(0);

List<String> linked = new LinkedList<>(); // Fast insert/remove at ends

Set<String> set = new HashSet<>();        // No order, O(1) average
set.add("x");
set.contains("x");

Set<String> sorted = new TreeSet<>();     // Sorted order — elements must be Comparable
```

### Map

**HashMap** — hash buckets; iteration order not defined; allows one null key. **LinkedHashMap** — hash map + linked list for insertion or access order (useful for simple LRU caches). **TreeMap** — sorted keys; no null keys if using natural order.

```java
Map<String, Integer> map = new HashMap<>();
map.put("one", 1);
map.get("one");                         // null if missing
map.getOrDefault("two", 0);
map.containsKey("one");
map.remove("one");

for (Map.Entry<String, Integer> e : map.entrySet()) {
    String k = e.getKey();
    int v = e.getValue();
}

map.forEach((k, v) -> System.out.println(k + "=" + v));   // Java 8
```

**Stream → Map:** `Collectors.toMap(keyFn, valueFn)` throws if duplicate keys appear. Use a **merge function** when keys can collide: `toMap(k -> k, v -> v, (a, b) -> a)` or `(a, b) -> b` depending on which value to keep.

### Iterator and fail-fast

Most collection iterators are **fail-fast**: if the collection is structurally modified (add/remove) other than through the iterator’s own `remove()`, they throw `ConcurrentModificationException`. This is a **best-effort** detect-in-single-thread check, not a concurrency guarantee — use concurrent collections for shared mutable data.

```java
Iterator<String> it = list.iterator();
while (it.hasNext()) {
    String s = it.next();
    if (s.isEmpty()) it.remove();       // Safe removal during iteration
}
// Do not modify collection structurally during enhanced for — ConcurrentModificationException
```

### Comparable and Comparator

**Comparable** — natural ordering built into the class (`compareTo`); one sort order only; used by `TreeSet`/`TreeMap` unless you pass a comparator. **Comparator** — external, multiple sort orders, lambdas-friendly; prefer when the class cannot be modified or when sort criteria vary at run time.

```java
public class User implements Comparable<User> {
    private String name;
    @Override
    public int compareTo(User other) {
        return this.name.compareTo(other.name);   // Natural order
    }
}

Collections.sort(users);              // Uses Comparable

Comparator<User> byNameLen = Comparator.comparingInt(u -> u.getName().length());
users.sort(byNameLen);                // Java 8 List.sort
users.sort(Comparator.comparing(User::getName).reversed());
```

**Comparator helpers (Java 8):** `comparing`, `thenComparing`, `naturalOrder`, `reverseOrder`.

---

<h2 id="lambdas-functional">Lambdas and functional interfaces (Java 8)</h2>

A **lambda** is syntactic sugar for an anonymous implementation of a **functional interface** (one abstract method). The compiler generates a **invokedynamic** / private method under the hood — you think in terms of behaviour passed as data, not inner class boilerplate.

### Lambda syntax

```java
// (parameters) -> expression
// (parameters) -> { statements; }

Runnable r = () -> System.out.println("run");
Comparator<String> cmp = (a, b) -> a.compareTo(b);

list.forEach(s -> System.out.println(s));           // Consumer
list.removeIf(s -> s.isEmpty());                    // Predicate
list.replaceAll(s -> s.trim());                     // UnaryOperator
```

### Functional interfaces (`@FunctionalInterface`)

Single **abstract** method (SAM). Java 8 adds many in `java.util.function`.


| Interface | Method | Example use |
|-----------|--------|-------------|
| `Predicate<T>` | `boolean test(T t)` | `removeIf`, `filter` |
| `Function<T,R>` | `R apply(T t)` | `map` |
| `Consumer<T>` | `void accept(T t)` | `forEach` |
| `Supplier<T>` | `T get()` | lazy creation |
| `UnaryOperator<T>` | `T apply(T t)` | `replaceAll` |

```java
@FunctionalInterface
public interface Validator {
    boolean validate(String input);
}

Validator notBlank = s -> s != null && !s.trim().isEmpty();
```

### Method references

```java
list.forEach(System.out::println);                  // Instance method ref
list.sort(String::compareToIgnoreCase);             // Instance method on type
Function<String, Integer> parser = Integer::parseInt;   // Static method ref
Supplier<List<String>> factory = ArrayList::new;    // Constructor ref
```

**Capture:** lambdas can use **effectively final** locals from enclosing scope (variables not reassigned after capture). Instance fields and `this` are always accessible.

---

<h2 id="streams">Streams API (Java 8)</h2>

A **Stream** is a sequence of elements supporting aggregate operations — **not** a data structure; it does not store elements. Built from collections, arrays, or generators. Streams encourage **declarative** pipelines (filter → map → reduce) but are not always faster than a plain `for` loop — clarity and composability are the main wins.

### Pipeline model

```
source → intermediate ops (lazy) → terminal op (triggers execution)
         filter, map, sorted, distinct, flatMap, ...
         collect, forEach, reduce, count, findFirst, ...
```

```java
List<String> result = names.stream()
    .filter(s -> !s.isEmpty())        // Intermediate — lazy
    .map(String::toUpperCase)
    .sorted()
    .distinct()
    .collect(Collectors.toList());  // Terminal — runs pipeline

long count = names.stream().filter(s -> s.startsWith("A")).count();
boolean any = names.stream().anyMatch(s -> s.length() > 10);
Optional<String> first = names.stream().findFirst();
```

### collect and grouping

```java
Map<Boolean, List<String>> partitioned = names.stream()
    .collect(Collectors.partitioningBy(s -> s.length() > 5));

Map<Integer, List<String>> byLen = names.stream()
    .collect(Collectors.groupingBy(String::length));

String joined = names.stream().collect(Collectors.joining(", "));
```

**`reduce`** — combine elements to one value (sum, max, concatenation). **`peek`** — debug-only side effect between steps; do not mutate state in `peek` for business logic.

```java
Optional<String> longest = names.stream()
    .reduce((a, b) -> a.length() >= b.length() ? a : b);

int totalLen = names.stream().mapToInt(String::length).sum();  // Often clearer than reduce for sums
```

### flatMap

**map** — one output per input. **flatMap** — each input maps to **zero or many** outputs; the results are flattened into one stream (e.g. line → words, order → line items).

```java
List<String> words = lines.stream()
    .flatMap(line -> Arrays.stream(line.split("\\s+")))
    .collect(Collectors.toList());
```

### Parallel streams

```java
long sum = list.parallelStream().mapToInt(Integer::intValue).sum();
```

**When parallel helps:** large in-memory collections, **CPU-bound** pure transforms, no shared mutable state. **When it hurts:** small lists, I/O inside pipeline, ordered side effects, or contended shared data — overhead and `ForkJoinPool.commonPool()` contention can make it slower. **Rule:** measure; default to sequential unless profiling shows gain.

**Streams are single-use** — cannot reuse after terminal operation.

---

<h2 id="optional-datetime">Optional and java.time (Java 8)</h2>

### Optional&lt;T&gt;

`Optional` makes **absence visible in the type system** for return values — callers are nudged to handle empty. It is **not** meant for fields, method parameters, or serialization (adds noise; does not prevent null elsewhere). Prefer `orElseGet` over `orElse` when the default is expensive to compute.

```java
Optional<String> opt = Optional.of("hello");        // Non-null required
Optional<String> empty = Optional.empty();
Optional<String> maybe = Optional.ofNullable(getName());   // null → empty

String s = opt.orElse("default");
String s2 = opt.orElseGet(() -> computeDefault());
opt.ifPresent(v -> System.out.println(v));

String s3 = opt.orElseThrow(() -> new IllegalArgumentException("missing"));
```

**Avoid:** `optional.get()` without `isPresent()` — use `orElse` / `ifPresent` instead.

### java.time (replace Date/Calendar)

Legacy `Date` and `Calendar` are mutable, awkward, and not thread-safe. **java.time** splits concepts clearly: calendar date without clock time (`LocalDate`), instant on the UTC timeline (`Instant`), and zoned civil time (`ZonedDateTime`). **Store UTC in databases**; convert to user zone only at display boundaries.

All core types in `java.time` are **immutable** and **thread-safe**.


| Type | Purpose |
|------|---------|
| `LocalDate` | Date without time zone (e.g. birthday) |
| `LocalTime` | Time without date |
| `LocalDateTime` | Date + time, no zone |
| `ZonedDateTime` | Date + time + zone |
| `Instant` | UTC timestamp (epoch-based) |
| `Duration` | Time-based amount (hours, minutes) |
| `Period` | Date-based amount (days, months, years) |

```java
LocalDate today = LocalDate.now();
LocalDate next = today.plusDays(7);
LocalDate parsed = LocalDate.parse("2024-06-15");   // ISO-8601

LocalDateTime dt = LocalDateTime.now();
DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm");
String text = dt.format(fmt);
LocalDateTime back = LocalDateTime.parse("15-06-2024 10:30", fmt);

Instant instant = Instant.now();
ZonedDateTime zdt = ZonedDateTime.of(dt, ZoneId.of("Asia/Kolkata"));

Duration d = Duration.between(start, end);
Period p = Period.between(startDate, endDate);
```

**Legacy bridge:** `Date.from(instant)` / `instant.atZone(zone).toLocalDate()` when interoping with old APIs.

---

<h2 id="exceptions-io">Exceptions and I/O</h2>

Exceptions unwind the stack until a matching `catch` or the thread’s uncaught handler runs. **Checked** exceptions force callers to acknowledge recoverable failures (I/O, SQL). **Unchecked** (`RuntimeException`) usually signals bugs or unrecoverable states — do not catch `Exception` broadly unless you rethrow or translate at a boundary (e.g. REST error mapper).

### Exception hierarchy (short)

**Hint:** catch **most specific** first; broad `catch (Exception e)` at the top level should log and rethrow or map to a user-facing error — not swallow.

- **`Throwable`** → **`Error`** (JVM serious — don't catch) | **`Exception`**
- **`Exception`** → **`RuntimeException`** (unchecked) | checked exceptions (must handle or declare)

```java
public void readFile() throws IOException {   // Declares checked exception
    // ...
}

try {
    risky();
} catch (IOException e) {
    e.printStackTrace();
} catch (SQLException e) {
    // multiple catch — most specific first
} finally {
    // always runs (except System.exit) — cleanup
}

try {
    return work();
} catch (Exception e) {
    throw e;
} finally {
    close();   // If close throws, may mask original exception — prefer try-with-resources
}
```

### try-with-resources (Java 7+)

Resources declared in `try (...)` must implement **`AutoCloseable`**. They are closed in **reverse order** when the block exits, even if an exception is thrown — avoids leaked file handles and connection pool exhaustion. Prefer this over manual `finally { close() }`.

```java
try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
    String line = br.readLine();
}   // br.close() called automatically — resource must implement AutoCloseable
```

### Common I/O classes

**NIO.2** (`java.nio.file`) is preferred for new code: `Path`, `Files.readAllLines`, `Files.write` handle encoding and exceptions cleanly. Classic **`InputStream`/`OutputStream`** remain common for libraries, sockets, and binary data — use buffered wrappers or `transferTo` for efficiency.

```java
Path path = Paths.get("data", "file.txt");          // java.nio.file (Java 7+)
List<String> lines = Files.readAllLines(path);      // Uses default charset — specify for portability
List<String> linesUtf8 = Files.readAllLines(path, StandardCharsets.UTF_8);
Files.write(path, Arrays.asList("a", "b"));

try (InputStream in = new FileInputStream("in.bin");
     OutputStream out = new FileOutputStream("out.bin")) {
    byte[] buf = new byte[8192];
    int n;
    while ((n = in.read(buf)) != -1) {
        out.write(buf, 0, n);
    }
}
```

---

<h2 id="multithreading">Multithreading basics</h2>

Each **thread** has its own stack; **heap objects are shared**. Without coordination, two threads can interleave updates and corrupt state. **`start()`** creates a new call stack and schedules the thread; calling **`run()`** directly just runs code in the **current** thread like a normal method.

### Thread and Runnable

```java
Runnable task = () -> System.out.println(Thread.currentThread().getName());

Thread t = new Thread(task, "worker");
t.start();                            // start() — not run() directly on Thread

Thread.sleep(1000);                   // Static — preferred; throws InterruptedException
```

### ExecutorService (preferred over raw Thread)

Raw threads are expensive to create in large numbers. **ExecutorService** pools and reuses threads, queues work, and gives **`Future`** for results and cancellation. Always **`shutdown()`** (or shutdownNow) on application stop so the JVM can exit cleanly.

```java
ExecutorService pool = Executors.newFixedThreadPool(4);
Future<Integer> future = pool.submit(() -> 42);
int result = future.get();            // Blocks — ExecutionException wraps task errors
pool.shutdown();
```

### synchronized

`synchronized` ensures **mutual exclusion** — only one thread holds the monitor at a time — and provides **happens-before** visibility when the lock is released and re-acquired. Keep critical sections **short**; holding locks while calling external services causes contention and deadlocks.

```java
public synchronized void increment() {   // Lock on this
    count++;
}

private final Object lock = new Object();
void update() {
    synchronized (lock) {
        // critical section — one thread at a time
    }
}
```

**Rules of thumb:** minimize shared mutable state; prefer `java.util.concurrent` (`ConcurrentHashMap`, `AtomicInteger`) over ad-hoc `synchronized` when possible.

### CompletableFuture (async composition, Java 8+)

Use when work is **async** and you need to **chain**, **combine**, or **recover** without blocking threads early. Built on `Executor`; default async pool is `ForkJoinPool.commonPool()` — supply your own executor for I/O-heavy or isolation.

```java
CompletableFuture<String> future = CompletableFuture
    .supplyAsync(() -> fetchFromRemote())           // Async supplier
    .thenApply(String::trim)                        // Transform result
    .exceptionally(ex -> "fallback");               // Recover on failure

// Combine two async results
CompletableFuture<String> a = CompletableFuture.supplyAsync(() -> loadA());
CompletableFuture<String> b = CompletableFuture.supplyAsync(() -> loadB());
CompletableFuture<String> both = a.thenCombine(b, (x, y) -> x + y);

// Wait for all
CompletableFuture.allOf(a, b).join();             // join() blocks — use at boundary only

String result = future.get(5, TimeUnit.SECONDS);    // Timeout avoids indefinite block
```

**Hints:** `get()` without timeout can hang forever — always bound wait time in services. `join()`/`get()` unwrap `ExecutionException`; handle cause. For many I/O tasks on Java 21+, consider **virtual threads** instead of growing thread pools.

### java.util.concurrent utilities (short)

| Type | Role |
|------|------|
| `ReentrantLock` | Explicit lock — tryLock, fairness, `Condition`; alternative to `synchronized` (virtual-thread hot paths) |
| `ReadWriteLock` | Many readers OR one writer |
| `CountDownLatch` | One or more threads wait until count hits zero (startup barrier) |
| `Semaphore` | Limit concurrent access to N resources |
| `BlockingQueue` | Producer–consumer with back-pressure |

### Deadlock (avoidance)

**Deadlock** — thread A holds lock 1, waits for 2; thread B holds 2, waits for 1. **Prevention:** acquire locks in a **fixed global order**, keep critical sections **short**, avoid calling foreign code while holding locks. **`jstack`** marks deadlocked threads — fix lock ordering, not just restart.

---

<h2 id="java-version-guide">Java 9 through 26 — version guide</h2>

Incremental **language and library** changes after the Java 8 core (above). Non-LTS releases add features quickly; **LTS** versions (11, 17, 21, 25) are what most teams standardize on in production.

**When to adopt (hint):** Stay on your current LTS until you **need** a feature or vendor support ends. Upgrade path is usually **8 → 11 → 17 → 21 → 25** — jump one LTS at a time in large codebases; run tests and watch for removed APIs (`javax.*` → Jakarta, internal JDK packages). Non-LTS (e.g. 26) is fine for learning and greenfield experiments; **long-lived services** should target an **LTS** runtime.

```bash
java -version                          # Installed JDK
javac --release 17 MyApp.java          # Compile for Java 17 API surface
java --enable-preview MyApp            # Preview language features (dev only)
java --list-modules                    # Platform modules (Java 9+)
```

**Preview features** — syntax may change; enable only when evaluating (`--enable-preview` on `javac` and `java`). **Final** features are safe to use at that JDK level with matching `--release`.

---

### Java 9 (Sep 2017)

**Theme:** modular JDK, immutable collection factories, stream/Optional polish.

**Platform modules (JPMS)**

```java
// module-info.java at project root
module com.myapp {
    requires java.sql;                 // Depends on SQL module
    requires transitive java.logging;  // Re-export to consumers
    exports com.myapp.api;             // Public API package
    opens com.myapp.internal to spring.core;  // Reflection for frameworks
}
```

Classpath apps without `module-info.java` still run on the **classpath** (unnamed module). Libraries increasingly ship as modules or automatic modules.

**Migration hint:** You do **not** need JPMS to run on Java 9+. Add `module-info.java` only when you want **strong encapsulation** or a modular JRE image (`jlink`). Most Spring/Maven apps stay classpath-based for years. If a library fails with *"module X does not export Y"*, try `--add-opens package/module=ALL-UNNAMED` as a temporary bridge — then fix dependencies or upgrade libraries.

**Collection factories** — compact, **immutable** (no null keys/elements in `List.of` / `Set.of`):

```java
List<String> list = List.of("a", "b", "c");
Set<Integer> set = Set.of(1, 2, 3);
Map<String, Integer> map = Map.of("one", 1, "two", 2);
Map<String, Integer> big = Map.ofEntries(
    Map.entry("x", 10), Map.entry("y", 20));
// list.add("z");                     // UnsupportedOperationException
```

**Stream / Optional**

```java
Stream.iterate(1, n -> n < 100, n -> n * 2).forEach(System.out::println);
list.stream().takeWhile(x -> x < 10).forEach(System.out::println);
opt.ifPresentOrElse(v -> use(v), () -> fallback());
opt.stream().map(String::toUpperCase);   // Stream of zero or one element
```

**Other:** JShell REPL (`jshell`); **private** methods in interfaces; try-with-resources on effectively final vars declared before `try`.

---

### Java 10 (Mar 2018)

**Theme:** local type inference with `var`.

```java
var names = new ArrayList<String>();   // Still ArrayList<String> — not var itself
var map = Map.of("a", 1);            // Map<String, Integer>
for (var entry : map.entrySet()) { }   // Works in enhanced for

// var user = null;                    // Error — cannot infer from null alone
// var notAllowed = (String s) -> s;   // Error — no var for lambda params (until later)
```

**Use `var` when** the right-hand type is obvious from the initializer. **Avoid** when it hides important type info (e.g. raw-looking numeric literals, complex generics).

**Note:** Java EE modules began leaving the JDK in **Java 9** (JEP 320); **Java 11** completed most removals. Add **Maven/Gradle** dependencies (Jakarta EE, JAXB) for APIs no longer bundled. Code that imported `javax.xml.bind` or `javax.annotation` on Java 8 needs explicit dependencies on Java 11+.

---

### Java 11 (Sep 2018, LTS)

**Theme:** practical string/HTTP APIs; trimmed JDK footprint.

**Adopt when:** moving off Java 8 — minimum for many modern libraries; use `--release 11` to avoid calling APIs removed from the JDK bundle (Java EE modules). Docker images: prefer **JDK** not JRE (JRE discontinued as separate product).

**String helpers**

```java
"  hi  ".strip();                      // "hi"
"".isBlank();                          // true
"a\nb\nc".lines().count();             // Stream of lines
"-".repeat(80);                        // Repeat char sequence
```

**HTTP Client** (`java.net.http`) — sync and async:

```java
HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://api.example.com/data"))
    .header("Accept", "application/json")
    .GET()
    .build();
HttpResponse<String> response = client.send(request,
    HttpResponse.BodyHandlers.ofString());
System.out.println(response.statusCode() + " " + response.body());

// Async
client.sendAsync(request, HttpResponse.BodyHandlers.ofString())
    .thenApply(HttpResponse::body)
    .thenAccept(System.out::println);
```

**Other:** `Optional.isEmpty()`; `Collection.toArray(String[]::new)`; run single-file source: `java Hello.java`; **removed** JavaFX and separate JRE — ship a JDK.

---

### Java 12 (Mar 2019)

**Theme:** switch expressions (preview); string utilities.

```java
// Switch expression — preview in 12, standard in 14
int numLetters = switch (day) {
    case MONDAY, FRIDAY, SUNDAY -> 6;
    case TUESDAY                -> 7;
    default -> {
        int len = day.name().length();
        yield len;                         // yield value from block arm
    }
};

String padded = "hello".transform(s -> s.toUpperCase());
String indented = "line\nline".indent(4);
```

---

### Java 13 (Sep 2019)

**Theme:** text blocks (preview); switch expression refinement.

```java
// Text block — preview; standard in 15
String html = """
    <html>
      <body>Hello</body>
    </html>
    """;
// Trailing """ position controls trailing newline stripIndent() cleans leading noise
```

---

### Java 14 (Mar 2020)

**Theme:** switch expressions **final**; records and instanceof patterns **preview**.

```java
// Switch expression — no fall-through break needed with ->
String result = switch (status) {
    case OK    -> "success";
    case ERROR -> "fail";
};

// Pattern matching instanceof — preview; standard in 16
if (obj instanceof String s && s.length() > 3) {
    System.out.println(s.toUpperCase());   // s in scope — no cast
}

// Record — preview; standard in 16
record Point(int x, int y) { }
```

**Helpful NPEs** — message like `Cannot invoke "String.length()" because "name" is null` (which variable was null).

---

### Java 15 (Sep 2020)

**Theme:** text blocks **final**; sealed classes **preview**.

```java
String sql = """
    SELECT id, name
    FROM users
    WHERE active = true
    """.stripIndent();

// Sealed hierarchy — preview; standard in 17
public sealed class Account permits Savings, Checking { }
public final class Savings extends Account { }
public final class Checking extends Account { }
```

**Sealed types** — compiler knows all subtypes; enables exhaustive `switch` without `default` in many cases.

---

### Java 16 (Mar 2021)

**Theme:** records and `instanceof` patterns **standard**.

```java
public record User(String name, String email, int age) {
    // Compact constructor — validate before fields assigned
    public User {
        if (age < 0) throw new IllegalArgumentException("age");
    }
    // equals, hashCode, toString, name(), email(), age() generated
}

// Prefer records for immutable DTOs / value objects — not for JPA entities with lazy fields
if (obj instanceof User u) {
    System.out.println(u.name());
}
```

**Records:** immutable, shallowly final fields; can implement interfaces; **cannot** extend other classes.

---

### Java 17 (Sep 2021, LTS)

**Theme:** sealed classes **final**; pattern switch **preview**; strong encapsulation of JDK internals.

**Adopt when:** default choice for new services through ~2023–2025; records and sealed types simplify domain models; many vendors ended Java 8/11 extended support windows. Watch **reflective** access to JDK internals — libraries may need updates or JVM `--add-opens` flags during transition.

```java
public sealed interface Shape permits Circle, Rectangle { }

public record Circle(double radius) implements Shape { }
public record Rectangle(double w, double h) implements Shape { }

// Pattern switch — preview 17–20, standard 21
static double area(Shape s) {
    return switch (s) {
        case Circle c    -> Math.PI * c.radius() * c.radius();
        case Rectangle r -> r.w() * r.h();
        // exhaustive if all permitted types covered
    };
}
```

**Migration note:** reflective access to JDK internals may break — use supported APIs; add JVM opens only when unavoidable (`--add-opens`).

---

### Java 18 (Mar 2022)

**Theme:** UTF-8 default; simple dev web server; JavaDoc `@snippet`.

```bash
jwebserver -p 8080 -d ./public       # Static file server — dev/testing only
```

**UTF-8 default charset** — `Files.readString(path)` and file I/O behave consistently across Windows/Linux/macOS without explicit `StandardCharsets.UTF_8` (still good practice to specify in APIs you expose).

**JavaDoc `@snippet`** — embed tested code samples in documentation.

---

### Java 19 (Sep 2022)

**Theme:** virtual threads, structured concurrency, record patterns — **preview**.

```java
// Virtual thread — cheap; millions feasible; block on I/O without blocking OS thread
Thread vt = Thread.ofVirtual().name("worker").start(() -> fetch(url));
Thread.startVirtualThread(() -> process());
```

**Foreign Function & Memory API (preview)** — call native code without JNI boilerplate (Panama; evolved across 19–22+).

**Structured concurrency (preview)** — group subtasks with a single failure/cancellation policy; see **Java 21** and **Java 25** for mature examples.

---

### Java 20 (Mar 2023)

**Theme:** scoped values preview; continued preview iterations.

```java
// ScopedValue — immutable inherited context (preview → standard Java 25)
private static final ScopedValue<User> CURRENT_USER = ScopedValue.newInstance();

ScopedValue.where(CURRENT_USER, user).run(() -> {
    handleRequest();   // CURRENT_USER.get() visible in this thread and child virtual threads
});
```

**Use scoped values** instead of `ThreadLocal` when you want immutable request context that propagates cleanly to virtual threads.

---

### Java 21 (Sep 2023, LTS)

**Theme:** virtual threads **production-ready**; pattern switch & record patterns **final**; sequenced collections.

**Adopt when:** high **concurrency blocking I/O** (HTTP microservices, many JDBC calls) without thread-pool tuning hell. **Not** a free win for CPU-bound work. Size **connection pools** for concurrent virtual threads, not “one platform thread” — pools can become the bottleneck if too small.

**Virtual threads** — best for **many blocking tasks** (HTTP, JDBC, file I/O). **Not** for CPU-bound parallel work (use platform thread pool or parallel streams carefully).

```java
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    List<Future<String>> futures = urls.stream()
        .map(url -> executor.submit(() -> fetch(url)))
        .toList();
    for (Future<String> f : futures) {
        System.out.println(f.get());
    }
}

// Pinning warning: synchronized block or native code inside virtual thread pins carrier thread
// Prefer ReentrantLock over synchronized in hot virtual-thread code if profiling shows pinning
```

**Sequenced collections**

```java
SequencedCollection<String> seq = new LinkedHashSet<>();
seq.addFirst("head");
seq.addLast("tail");
String first = seq.getFirst();
List<String> rev = seq.reversed().stream().toList();
```

**Pattern matching**

```java
if (obj instanceof User(String name, var age)) {
    System.out.println(name + " is " + age);
}

String label = switch (obj) {
    case Integer i when i > 0 -> "positive";
    case Integer i            -> "non-positive";
    case String s             -> "string: " + s;
    case null                 -> "null";
    default                   -> "other";
};
```

---

### Java 22 (Mar 2024)

**Theme:** unnamed variables `_` **preview**; stream gatherers **preview**; constructor flexibility **preview**.

```java
// Unnamed variable — discard value deliberately
try {
    int _ = riskyParse(input);
} catch (NumberFormatException _) {
    useDefault();
}

for (int _ : items) { count++; }       // Only side effect matters

// Unnamed pattern
if (obj instanceof Point(int x, _)) {
    System.out.println("x = " + x);
}

// Stream gatherers — preview; standard Java 24
Stream.of(1, 2, 3, 4, 5)
    .gather(Gatherers.windowFixed(2))
    .forEach(System.out::println);     // [1,2], [3,4], [5]
```

---

### Java 23 (Sep 2024)

**Theme:** primitive patterns **preview**; module import **preview**; Markdown JavaDoc.

```java
// Primitive type in switch pattern — preview (23+); still preview in 25/26 — requires --enable-preview
static String classify(Object o) {
    return switch (o) {
        case int i when i > 0 -> "positive int";
        case int i            -> "non-positive int";
        case String s         -> "string";
        default               -> "other";
    };
}

// Module import — preview → standard Java 25 (fewer import lines)
// import module java.base;
```

**Flexible constructor bodies (preview)** — run validation/logging before `super(...)` or `this(...)` (standard Java 25).

---

### Java 24 (Mar 2025)

**Theme:** stream gatherers **standard**; class-file API; virtual-thread JVM improvements.

```java
import java.util.stream.Gatherers;

List<List<Integer>> windows = Stream.of(1, 2, 3, 4, 5, 6)
    .gather(Gatherers.windowFixed(3))
    .toList();                         // [[1,2,3], [4,5,6]]

// Custom gatherer — fold-like intermediate step
.gather(Gatherers.fold(
    () -> new ArrayList<Integer>(),
    (list, n) -> { list.add(n); return list; },
    Gatherers.defaultIdentifyFinishList()))
```

**Class-file API** — read/generate `.class` files without third-party bytecode libraries (tools, agents, codegen frameworks).

---

### Java 25 (Sep 2025, LTS)

**Theme:** scoped values **final**; instance `main`, compact files, flexible constructors, module import **final**; structured concurrency & primitive patterns **still preview**.

**Adopt when:** starting **new long-lived** projects after 21 — you get stable **scoped values** and simpler entry points. **Structured concurrency** remains preview (`--enable-preview`) as of 25/26 — evaluate, do not assume production-final API yet.

**Instance main & compact files** — reduce ceremony for scripts and learning:

```java
// Top-level void main() — no static class wrapper (Java 25+)
void main() {
    IO.println("Hello, Java 25");
}

// Compact source — drop class wrapper for single-class files in some layouts
```

**Flexible constructor bodies**

```java
public class User {
    private final String name;
    public User(String name) {
        if (name == null || name.isBlank())
            throw new IllegalArgumentException("name");
        this.name = name.strip();        // Logic before field init complete
    }
}
```

**Structured concurrency (preview — Java 25+)**

Requires `--enable-preview` on `javac` and `java`. API evolved: Java 21 used `new StructuredTaskScope.ShutdownOnFailure()`; Java 25+ prefers `StructuredTaskScope.open(...)`. Check JEP 505 for the current factory methods.

```java
// Illustrative — Java 21-style preview API (enable-preview required on 25+)
try (var scope = StructuredTaskScope.open()) {
    Subtask<String> a = scope.fork(() -> loadA());
    Subtask<String> b = scope.fork(() -> loadB());
    scope.join();
    return merge(a.get(), b.get());
}   // Subtasks cancelled when scope closes
```

**Scoped values (final in Java 25)** — replace mutable `ThreadLocal` for request-scoped immutable data (works well with virtual threads).

---

### Java 26 (Mar 2026) — current feature release

**Theme:** HTTP/3; continued concurrency/pattern previews; legacy cleanup.

**Hint:** treat as **bleeding edge** — fine for trying new APIs locally; production services should run an **LTS** JDK unless you have a deliberate upgrade cadence for non-LTS releases.

```java
// HTTP/3 (QUIC) — opt-in; HTTP/2 remains default (Java 26+, JEP 517)
HttpClient client = HttpClient.newBuilder()
    .version(HttpClient.Version.HTTP_3)   // May downgrade to HTTP/2/1.1 if unavailable
    .build();
```

| Area | Change |
|------|--------|
| **HTTP Client** | HTTP/3 / QUIC support |
| **Applet API** | Removed (legacy browser plugin) |
| **Structured concurrency** | Sixth preview — API stabilization |
| **Primitive patterns** | Fourth preview |
| **Lazy constants** | Preview — defer expensive constant init |
| **Vector API** | Incubator — SIMD numeric kernels |

Non-LTS — public updates until ~September 2026; plan upgrades to **Java 27** or adopt **Java 25 LTS** for long-lived services.

---

**Version quick reference guide**


| If you need… | Minimum Java |
|--------------|--------------|
| Lambdas, streams, `java.time` | **8** |
| `var`, `List.of` | **10** / **9** |
| HTTP Client, `String.repeat` | **11** |
| Switch expressions, text blocks | **14** / **15** |
| Records, `instanceof` patterns | **16** |
| Sealed classes | **17** |
| Virtual threads, pattern `switch` | **21** |
| Stream gatherers | **24** |
| Instance `main`, compact files, scoped values | **25** |
| Structured concurrency, primitive patterns | **25+** (preview — `--enable-preview`) |

**Check your JDK:** `java -version` and `java --list-modules`. Match Maven/Gradle `release` to the oldest runtime you deploy to.

---

<h2 id="common-pitfalls">Common pitfalls and mistakes</h2>

Quick reference for frequent bugs. For **why** they happen (memory model, iterators, hash contracts), see [Core deep dives](#deep-dives) and [Tricky questions](#tricky-questions).

| Pitfall | Why it hurts | What to do |
|---------|--------------|------------|
| **`==` on strings** | Compares references, not text | Use `equals` / `equalsIgnoreCase` |
| **Mutating strings with `+` in loops** | Creates many objects | `StringBuilder` |
| **Unboxing null `Integer`** | `NullPointerException` | Null-check or `Optional` |
| **Modifying list during enhanced for** | `ConcurrentModificationException` | Use `Iterator.remove()` |
| **Raw types `List list`** | Loses type safety | `List<String>` |
| **equals without hashCode** | Breaks `HashMap`/`HashSet` | Override both together |
| **Downcast without instanceof** | `ClassCastException` | Check type first |
| **Calling `Thread.run()`** | Runs in current thread | Call `start()` |
| **Shared mutable state across threads** | Race conditions | `synchronized` or concurrent utilities |
| **Reusing a Stream** | `IllegalStateException` | Create new stream from source |
| **`Optional.get()` blindly** | NPE-style failure | `orElse`, `orElseThrow`, `ifPresent` |
| **`parallelStream()` on small data** | Slower than sequential | Measure; use for large CPU-bound work |
| **Ignoring checked exceptions** | Compile errors or swallowed failures | Handle, declare, or wrap thoughtfully |
| **`SimpleDateFormat` shared** | Not thread-safe | `java.time` formatters (immutable) |
| **Assuming `subList` is independent** | Backed by original list | Copy if needed: `new ArrayList<>(list.subList(a,b))` |
| **`Collectors.toMap` without merge** | `IllegalStateException` on duplicate keys | Add merge: `(a, b) -> a` or group first |
| **`CompletableFuture.get()` no timeout** | Thread blocked indefinitely | `get(timeout, unit)` or async callbacks |
| **Lock order A→B vs B→A** | Deadlock under contention | Global lock ordering; short critical sections |

---

<h2 id="quick-recipes">Quick Recipes</h2>

Copy-paste patterns for everyday tasks. Adjust types and null-handling for your domain.

### Filter and collect with Stream

**Hint:** terminal `collect` runs the whole pipeline once — intermediate ops are lazy until then.

```java
List<String> longNames = users.stream()
    .map(User::getName)
    .filter(n -> n.length() > 5)
    .collect(Collectors.toList());
```

### Group and count

**Hint:** `groupingBy` with `counting()` is the stream equivalent of `Map<K, Long>` frequency tables.

```java
Map<String, Long> countByDept = employees.stream()
    .collect(Collectors.groupingBy(Employee::getDept, Collectors.counting()));
```

### Immutable map (Java 8 — copy after build)

**Hint:** Java 9+ `Map.of` / `Map.copyOf` are simpler when data is known at creation time.

```java
Map<String, Integer> scores = new HashMap<>();
scores.put("a", 1);
Map<String, Integer> frozen = Collections.unmodifiableMap(new HashMap<>(scores));
```

### Safe null-friendly chain

**Hint:** each `map` short-circuits on empty — no nested `if (user != null && user.getAddress() != null)`.

```java
String city = Optional.ofNullable(user)
    .map(User::getAddress)
    .map(Address::getCity)
    .orElse("Unknown");
```

### Sort list of objects

**Hint:** `comparing` + `thenComparing` chain replaces verbose `Comparator` anonymous classes.

```java
employees.sort(Comparator.comparing(Employee::getName)
    .thenComparingInt(Employee::getAge));
```

### Read all lines from file

**Hint:** `readAllLines` loads entire file into memory — for large files use `Files.lines(path)` in try-with-resources and stream processing.

```java
List<String> lines = Files.readAllLines(Paths.get("input.txt"));
```

### Simple thread pool task

**Hint:** always `shutdown()` or `shutdownNow()` on app stop; use virtual-thread executor (Java 21+) for many blocking tasks instead of huge fixed pools.

```java
ExecutorService ex = Executors.newSingleThreadExecutor();
ex.submit(() -> doWork());
ex.shutdown();
```

### Async chain with CompletableFuture

**Hint:** compose remote calls without blocking between stages; handle errors in `exceptionally` or `handle`.

```java
CompletableFuture<User> userFuture = CompletableFuture
    .supplyAsync(() -> userClient.fetchById(id))
    .thenApply(user -> enrich(user))
    .exceptionally(ex -> User.guest());

User user = userFuture.get(10, TimeUnit.SECONDS);
```

---

<h2 id="deep-dives">Core deep dives</h2>

Explanations that tie together language rules, JVM behaviour, and production debugging. Read these when a pitfall or tricky question points here.

### Memory: stack, heap, metaspace

| Area | Holds | Lifetime | Notes |
|------|--------|----------|-------|
| **Stack** (per thread) | Local vars, call frames | Method call | Fast; fixed-ish size; `StackOverflowError` if too deep |
| **Heap** | Objects, arrays | GC-managed | `-Xmx` caps max heap; `OutOfMemoryError` if exhausted |
| **Metaspace** (Java 8+) | Class metadata | GC when class loader collected | Replaced PermGen; leak if class loaders not released |

**Reference variables** on the stack point to objects on the heap. Assigning `a = b` copies the reference, not the object.

### Class loading (short)

```
Bootstrap → Platform (extension) → Application class loaders
```

- **Bootstrap** — core JDK classes (`java.lang.*`).
- **Application loader** — your classpath / module path.
- **Parent delegation** — child asks parent first; prevents core classes from being replaced accidentally.
- **Custom class loaders** — plugins, app servers, OSGi-style isolation; **leak** if loaders are never collectable (old deployments, hot redeploy without cleanup).

### Object initialization order

For `new Sub()` when `Sub extends Base`:

1. Static fields and static blocks of **Base**, then **Sub** (once per class).
2. Instance fields and instance blocks of **Base**, then **Base** constructor.
3. Instance fields and blocks of **Sub**, then **Sub** constructor.

**Why it matters:** overridden methods called from a superclass constructor run on a **partially constructed** subclass — avoid calling overridable methods from constructors.

### `equals`, `hashCode`, and contracts

- **`equals`** — reflexive, symmetric, transitive, consistent; `x.equals(null)` is false.
- **`hashCode`** — equal objects **must** have equal hash codes; unequal objects **should** differ (for hash table performance).
- **Inheritance trap:** `equals` is often **not** symmetric if subclass adds fields but compares with superclass only — prefer **`record`**, **composition**, or **do not override equals** in subclasses of concrete classes used as keys.

### HashMap internals (conceptual)

- Array of **buckets**; index = `hash(key) & (length - 1)` (power-of-two size).
- Collision: linked list or tree (when many keys land in one bucket).
- **Load factor** (default 0.75) triggers **resize** (rehash) — expensive; size upfront if you know count.
- **Keys must be stable** — do not mutate fields used in `equals`/`hashCode` while key is in map.
- **`ConcurrentHashMap`** — since Java 8: **node-level** CAS / synchronized bins (not legacy segments); no global read lock; **no** `null` keys/values.

### Generics and erasure

Compile-time checks only. At runtime `List<String>` is `List`. You **cannot**: `new T()`, `instanceof List<String>`, `new T[]`. **Bridge methods** preserve polymorphism after erasure. **PECS:** `? extends T` to read (producer), `? super T` to write (consumer).

### Stream laziness

Intermediate operations build a pipeline; **nothing runs** until a **terminal** operation. Short-circuit ops (`findFirst`, `anyMatch`) may not process the whole stream.

```java
list.stream().filter(x -> { System.out.println("filter"); return true; }).count();
// Prints once per element only when count() runs — not when stream() is called
```

Side effects in `filter`/`map` for debugging are a smell — use `peek` sparingly and never for business logic.

### Happens-before (concurrency)

The JVM guarantees visibility when:

- Unlock → subsequent lock on **same** monitor.
- **`volatile`** write → subsequent read of that variable.
- **`Thread.start()`** → actions in started thread.
- **`Thread.join()`** return → actions in joined thread complete.

Without happens-before, another thread may see **stale** values even on multi-core CPUs. **`synchronized`** and **`volatile`** establish ordering; **`Atomic*`** uses CAS with volatile semantics.

### GC at a glance


| Collector | Typical use |
|-----------|-------------|
| **G1** (default on many JDKs) | Balanced throughput/latency; regions; `-XX:MaxGCPauseMillis` hint |
| **ZGC / Shenandoah** | Very low pause targets; large heaps; Java 17+ common in latency-sensitive services |
| **Serial** | Small apps, single core |

**Stop-the-world** pauses: all application threads halted during certain GC phases. **Tuning without metrics is guessing** — enable GC logging (`-Xlog:gc*` on modern JDKs) and watch pause times vs throughput.

### Checked vs unchecked exceptions

- **Checked** (`IOException`, `SQLException`) — compiler forces handle or declare; use for recoverable, expected failures callers should plan for.
- **Unchecked** (`RuntimeException`, NPE, `IllegalArgumentException`) — programming bugs or non-recoverable; do not blanket-catch `Exception` unless rethrowing or at thread boundary.

### Serialization (basics)

**Serialization** converts object graphs to bytes (`ObjectOutputStream`) for storage or wire transfer. **`Serializable`** is a marker interface — no methods, but opts the class into default binary format. **`transient`** fields are skipped; **`serialVersionUID`** stabilizes version compatibility when class shape changes.

**Hints:** default serialization is **brittle** (private fields, inheritance, evolution) — prefer **JSON**, **Protobuf**, or explicit DTO mapping for services. Never deserialize **untrusted** bytes (gadget chains / RCE). `Optional`, lambdas, and many framework types are poor serialization citizens.

```java
public class Order implements Serializable {
    private static final long serialVersionUID = 1L;
    private final String id;
    private transient Logger log = Logger.getLogger(...);  // Re-create after read
}
```

---

<h2 id="tricks">Tricks and shortcuts</h2>

Small patterns that save lines or avoid common bugs — not replacements for clear structure when code gets complex.

### Collections and maps

```java
// Swap without temp (ints — watch overflow on a+b)
a ^= b; b ^= a; a ^= b;

// Map value with default if absent — atomic on ConcurrentHashMap
map.computeIfAbsent(key, k -> expensiveLoad(k));
map.merge(key, 1, Integer::sum);              // Count occurrences

// Immutable copy — safe to expose from getters
List<String> copy = List.copyOf(original);    // Java 10+ — null forbidden
Set.copyOf(set);
Map.copyOf(map);

// EnumSet / EnumMap — compact and fast for enum keys
EnumSet.of(Status.ACTIVE, Status.PENDING);
EnumMap<Status, String> labels = new EnumMap<>(Status.class);
```

### Strings and text

```java
String joined = String.join(", ", list);       // Java 8+
boolean blank = str == null || str.isBlank();  // Java 11+
String trimmed = str == null ? "" : str.strip();

// Switch on strings — hash-based, null NPE if not checked
if (s != null) switch (s) { case "A" -> ...; default -> ...; }
```

### Streams one-liners

```java
Optional<User> top = users.stream().max(Comparator.comparingInt(User::getScore));
Map<Boolean, List<User>> split = users.stream()
    .collect(Collectors.partitioningBy(User::isActive));
String csv = names.stream().collect(Collectors.joining(","));
IntStream.range(0, n).forEach(i -> ...);
OptionalInt first = IntStream.of(arr).filter(x -> x > 0).findFirst();
```

### Concurrency helpers

```java
// Double-checked locking — must use volatile (or holder idiom)
private volatile Expensive instance;
Expensive get() {
    Expensive local = instance;
    if (local == null) {
        synchronized (this) {
            local = instance;
            if (local == null) instance = local = new Expensive();
        }
    }
    return local;
}

// Static holder — lazy, thread-safe, no sync on hot path
private static class Holder { static final Service S = new Service(); }
Service s = Holder.S;

AtomicInteger counter = new AtomicInteger();
counter.updateAndGet(n -> n + delta);
```

### Time and resources

```java
Instant start = Instant.now();
// work
Duration elapsed = Duration.between(start, Instant.now());

// Try-with-resources — multiple resources
try (var in = Files.newInputStream(path);
     var out = Files.newOutputStream(outPath)) {
    in.transferTo(out);                        // Java 9+
}
```

### Debugging JVM issues

```bash
jcmd <pid> VM.flags                    # Effective JVM flags
jcmd <pid> GC.heap_info                # Heap summary
jstack <pid>                           # Thread dump — deadlocks marked
jmap -histo:live <pid>                 # Object histogram (brief pause)
```

---

<h2 id="tricky-questions">Tricky questions (with answers)</h2>

Short “gotcha” scenarios — read the **why**, not just the answer. If a topic feels thin, follow the link to [Core deep dives](#deep-dives).

### Strings and wrappers

**Q:** `"abc" == new String("abc")` — true or false?  
**A:** **False.** Literal may be in the string pool; `new` always creates a separate heap object. Use `equals` for content.

**Q:** `Integer a = 127; Integer b = 127; a == b`?  
**A:** **True** (cache −128…127). For `200`, **false** — different objects. Use `equals` for values.

**Q:** Why is `String` immutable?  
**A:** String pool sharing, safe as `HashMap` keys, thread-safe without locking, security (class names, URLs), and stable hash for collections.

### Collections

**Q:** Can you add to a list while foreach-ing?  
**A:** **No** (unless `Iterator.remove()`). Structural change invalidates iterator → `ConcurrentModificationException`. Fail-fast, not thread-safe detection.

**Q:** `Arrays.asList(1,2,3).add(4)` — works?  
**A:** **Throws** — fixed-size list backed by array. Use `new ArrayList<>(Arrays.asList(...))` for a mutable list.

**Q:** `HashMap` allows one null key?  
**A:** **Yes** (Java 8). `ConcurrentHashMap` — **no** null key or value. `TreeMap` — no null key (NPE on compare).

**Q:** `subList(0, 3)` — independent copy?  
**A:** **No** — view backed by original; changes either way. Copy: `new ArrayList<>(list.subList(0, 3))`.

### OOP and types

**Q:** Can you override `static` method?  
**A:** **No** — static methods are **hidden**, not overridden. Dispatch is by **reference type** at compile time, not runtime object.

**Q:** Order: static block, static field init, constructor?  
**A:** Static fields/blocks run **top to bottom once** when class first loaded; then per-instance fields/blocks; then constructor.

**Q:** `finally` with `return` in `try`?  
**A:** `finally` runs; if `finally` also returns, it **wins** — avoid returning from `finally`.

### Generics and arrays

**Q:** `List<String>[] array = new List<String>[10]` — legal?  
**A:** **Compile error** — generic array creation forbidden (heap pollution). Use `List<?>[]` or `ArrayList<List<String>>`.

**Q:** Why erasure?  
**A:** Backward compatibility with pre-generics bytecode and libraries; trade-off is no reified generics at runtime.

### Concurrency

**Q:** `volatile` makes compound `i++` atomic?  
**A:** **No** — `volatile` ensures visibility, not atomicity of read-modify-write. Use `AtomicInteger` or `synchronized`.

**Q:** `ThreadLocal` in a thread pool — risk?  
**A:** **Leak** if not `remove()` after use — pooled thread keeps value; next request sees wrong context or retains large objects.

**Q:** Virtual threads + `synchronized` block on hot path?  
**A:** May **pin** carrier platform thread under load — profile; prefer `ReentrantLock` or refactor if pinning shows up.

**Q:** `CompletableFuture.get()` with no timeout?  
**A:** Blocks **forever** if the task never completes — use `get(timeout, unit)`, or compose with `thenAccept` / `whenComplete` and propagate errors explicitly.

### Streams and Optional

**Q:** Is a Stream a collection?  
**A:** **No** — one-time pipeline; can be **infinite** (`Stream.iterate`). Source is often a collection, but stream itself stores no elements.

**Q:** `Optional.of(null)`?  
**A:** **NPE immediately.** Use `Optional.ofNullable(null)` → empty.

**Q:** Return `Optional` from a field / DB column always?  
**A:** **Debated** — good for **return types**; poor as bean field or JSON body (serialization noise). Do not use `Optional` in `List` elements.

### JVM

**Q:** `System.gc()` — guaranteed full GC?  
**A:** **Hint only** — JVM may ignore. Do not rely on it in production code.

**Q:** Class loaded twice?  
**A:** Same class name + **same loader** → one class. Same name, **different loader** → two unrelated types — `instanceof` across loaders fails.

**Q:** `-Xmx` and `-Xms` equal — why?  
**A:** Avoids heap **resize** at startup; predictable memory; trade-off is reserving memory early.

---

<h2 id="tips">Tips</h2>

Practical habits grouped by context — skim the subsection that matches what you are doing today.

### Everyday coding

- **Prefer interfaces for types** — `List<String> list = new ArrayList<>()` not concrete type on left.
- **Use `final` for locals** when not reassigned — clearer intent; required for lambda capture.
- **Immutability** — `String`, `LocalDate`, unmodifiable collections reduce bugs in concurrent code.
- **Override `equals`/`hashCode`** together when objects go in hash-based collections.
- **`@Override`** catches signature mistakes at compile time.
- **Diamond operator `<>`** — `new HashMap<>()` lets compiler infer type args (Java 7+).
- **Lambdas** replace anonymous inner classes for SAM interfaces — shorter, readable.
- **Streams** express *what*, not *how* — but a simple loop is fine when clearer or when you need `break`/multi-pass.
- **`Collectors.toList()`** — mutable list in Java 8–15; **unmodifiable** from Java 16+ `toList()` on stream.
- **`java.time`** for all new date logic — avoid `Date`/`Calendar` unless integrating legacy APIs.
- **`Optional` returns** document absence — not for fields, parameters, or serialization.
- **Try-with-resources** for anything `AutoCloseable` — files, streams, JDBC connections.
- **ExecutorService** over raw `new Thread()` — lifecycle and pooling; shut down on app stop.
- **`CompletableFuture`** for async pipelines — always bound `get()` with timeout at integration boundaries.

### Production and JDK choice

- **Compile with `-Xlint:unchecked`** occasionally to catch raw generic warnings.
- **Pin your JDK** — `--release N` (or Maven/Gradle `release`) so you do not call APIs absent on the runtime.
- **LTS for long-lived services** — 8, 11, 17, 21, 25; align team, CI, and deployment image.
- **Preview features** — evaluate with `--enable-preview`; do not ship preview syntax until it is final.
- **Records** (16+) for immutable DTOs — not for JPA entities with lazy relations or inheritance trees.
- **Virtual threads** (21+) — blocking I/O at scale; keep synchronized/native sections short to avoid pinning.
- **Pattern matching** — replace cast chains; use sealed types (17+) for exhaustive switches.

### Design and review

- **Program to interfaces** — inject dependencies; eases testing and swapping implementations.
- **Fail fast** — validate arguments in constructors and public methods; `Objects.requireNonNull`.
- **Do not swallow exceptions** — log with context or rethrow wrapped; empty `catch` hides outages.
- **Measure before optimizing** — stream vs loop, parallel stream, and micro-benchmarks lie easily (JMH for serious work).
- **API surface** — return `List`, `Set`, `Map` interfaces; accept least specific type needed (`Collection`, `Iterable`).
- **Defensive copies** — return `List.copyOf(internal)` from getters if the backing list must stay private.
- **Time zones** — store **Instant** or **UTC** in DB; convert to zone only at UI/report boundary.
- **Resource bounds** — cap thread pools, queue sizes, and HTTP client concurrency; unbounded queues mask overload until OOM.

### Reading code and legacy systems

- **Know your libraries’ thread-safety** — `SimpleDateFormat`, `HashMap`, `ArrayList` are not; `DateTimeFormatter` is immutable.
- **Spot erasure** — raw types and unchecked casts at JSON/ORM boundaries cause `ClassCastException` at runtime.
- **Class loader leaks** on redeploy — common in old app servers; symptom is metaspace OOM after many deploys.
- **When in doubt, read the JDK source or javadoc** — behaviour of `ConcurrentHashMap`, `ForkJoinPool`, and `Optional` is specified, not guessed.

---