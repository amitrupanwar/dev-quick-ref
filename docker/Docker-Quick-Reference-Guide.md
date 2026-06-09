<p align="center">
  <img src="docker-logo-deep-blue.svg" alt="Docker" width="320" />
</p>

# Docker Quick Reference Guide

**Prepared by:** Amit Rupanwar

---

## Table of Contents

1. [What and why Docker](#what-why-docker)
2. [Info and Version](#info-and-version)
3. [Docker daemon (Linux)](#docker-daemon-service)
4. [Images](#images)
5. [Containers - Run](#containers-run)
6. [Containers - Lifecycle](#containers-lifecycle)
7. [Containers - Inspect and Logs](#containers-inspect-and-logs)
8. [Exec and Copy](#exec-and-copy)
9. [Volumes](#volumes)
10. [Networks](#networks)
11. [Build (Dockerfile)](#build-dockerfile)
12. [Docker Hub and Registry](#docker-hub-and-registry)
13. [Docker Compose](#docker-compose)
14. [Docker Swarm (docker service)](#docker-swarm-service)
15. [Cleanup and System](#cleanup-and-system)
16. [Quick Recipes](#quick-recipes)
17. [Common errors, mistakes and troubleshooting](#common-errors)
18. [Tips](#tips)
19. [Alternatives and competitors](#alternatives-competitors)

---
<a id="what-why-docker"></a>

## What and why Docker


### What is Docker?

**Docker** is a platform for building, shipping, and running apps in **containers** — lightweight, isolated processes that share the host OS kernel but have their own filesystem, network, and process space.

You package an app and its dependencies into an **image** (read-only template). Running an image creates a **container**. Same image runs the same way on your laptop, CI, and production — “works on my machine” becomes “works everywhere the image runs.”

### Why use it? (vs virtual machines or bare metal)


| Virtual machine | Docker container |
|-----------------|------------------|
| Full OS per VM (GBs, minutes to boot) | Shares host kernel (MBs, seconds to start) |
| Heavy resource use | Pack many apps on one host |
| Manual install steps per server | `docker run` or Compose from one definition |
| “Snowflake” servers | Immutable **images** — rebuild and redeploy |
| Slow iteration on deploy | Build once, run anywhere |

**Example:** Installing Java, libs, and config on three servers by hand vs `docker run myapp:1.0` on each — same artifact, same behavior.

### Docker components (basic)


| Component | Role |
|-----------|------|
| **Docker client** | CLI you type (`docker run`, `docker build`) — sends requests to the daemon |
| **Docker daemon (`dockerd`)** | Background engine on the host: builds images, runs/stops containers, manages networks and volumes |
| **Image** | Read-only stack of layers + metadata (OS libs, app, config). Built from a **Dockerfile** or pulled from a **registry** |
| **Container** | Running (or stopped) instance of an image — adds a thin **writable layer** for runtime changes |
| **Dockerfile** | Text recipe: `FROM`, `COPY`, `RUN`, `CMD` → `docker build` produces an image |
| **Registry** | Store for images (Docker Hub, ECR, Harbor, etc.) — `docker pull` / `docker push` |
| **Volume** | Persistent storage outside the container’s writable layer (databases, uploads) |
| **Network** | Virtual network so containers talk by name on a custom bridge; publish ports with `-p` |
| **Docker Compose** | Multi-container apps from one YAML file (web + db + cache) |
| **Docker Swarm** | Built-in orchestration: replicated **services** across multiple nodes (optional; Kubernetes is more common at scale) |

### How the pieces connect (short)

```
Dockerfile  →  docker build  →  image  →  docker run  →  container
                                    ↓
                              registry (push/pull)
                                    ↓
                    volumes (data) + networks (connectivity)
```

- **Client → daemon:** if you see “Cannot connect to the Docker daemon,” the engine is not running (see [Docker daemon](#docker-daemon-service)).
- **Image vs container:** deleting a container does not delete the image; changing files inside a running container does not change the image unless you `docker commit` or rebuild.
- **OCI standard:** Docker images follow the open **OCI** format — Kubernetes and other runtimes can run the same images without Docker as the runtime.

---

<a id="info-and-version"></a>

## Info and Version


```bash
docker version                       # Client and server (daemon) versions
docker info                          # Storage driver, networks, image/container counts
docker help                          # List all commands
docker help run                      # Help for a specific command
docker --context <name> info         # Info for remote / alternate daemon
```

---

<a id="docker-daemon-service"></a>

## Docker daemon (Linux)


```bash
sudo service docker start          # Start Docker engine (SysV) — also: stop, restart, status
sudo systemctl start docker        # Start Docker engine (systemd)
sudo systemctl enable docker       # Start engine on boot
docker start <name>                # Start one container (not the engine)
docker compose start               # Start stopped Compose services
docker service create ...          # Swarm app — no "docker service start"
```

**Cannot connect to the Docker daemon** → start the engine first. **Windows:** Docker Desktop / Services (no `service docker`). Swarm CLI: see [Docker Swarm](#docker-swarm-service).

---

<a id="images"></a>

## Images


An **image** is a read-only template (layers + metadata). A **container** is a running (or stopped) instance of an image with a writable layer on top.

```bash
docker images                        # List local images (alias: docker image ls)
docker images -a                     # All images (including intermediate/dangling)
docker images -q                     # Image IDs only
docker images --filter "dangling=true"   # Untagged / dangling images
docker pull <image>:<tag>            # Download image (default tag: latest)
docker pull mysql:8.0                # Example with explicit tag
docker pull user/repo@sha256:<digest>    # Pull by immutable digest
docker tag <source> <target>         # Tag image, e.g. myapp:1.0 → myuser/myapp:1.0
docker rmi <image>                   # Remove image
docker rmi -f <image>                # Force remove
docker image prune                   # Remove dangling images
docker image prune -a                # Remove all unused images
docker image inspect <image>         # Metadata (layers, env, cmd, size)
docker history <image>               # Show layers / Dockerfile steps
docker save -o app.tar myapp:1.0     # Export image(s) to tar
docker load -i app.tar               # Import image from tar
docker commit <container> myimg:1.0  # Create image from container changes
docker import <tar> myimg:1.0        # Image from tarball (no Dockerfile history)
docker export <container> > fs.tar   # Export container filesystem (not full image)
```

**Image reference format**

```bash
nginx                                # Official image → library/nginx on Hub
mysql:8.0                            # Official image with tag
myuser/myapp:1.0                     # User/org repository on Hub
registry.example.com/app:1.0         # Private registry host
nginx@sha256:abc...                  # Immutable digest (not a tag)
```

---

<a id="containers-run"></a>

## Containers - Run


**`docker run`** = `create` + `start` in one step. **`docker create`** only reserves the container; use **`start`** when you want to control startup timing.

### Basic run

```bash
docker run <image>                      # Create and start (foreground)
docker create <image>                   # Create only, do not start
docker start <container>              # Start a created/stopped container
docker run -d <image>                   # Detached (background)
docker run -it <image> bash             # Interactive + TTY (shell)
docker run --name app1 -d httpd         # Named container
docker run --rm -it ubuntu bash         # Auto-remove when container exits
docker attach <container>               # Attach stdin/stdout to running container
```

### Port mapping

**`-p host:container`** publishes a container port to the host. **`EXPOSE` in Dockerfile** only documents the port — it does not publish it; you still need `-p` or `-P` at run time.

```bash
docker run -p <host>:<container> <image>
docker run -p 8100:80 --name apache1 -d httpd   # localhost:8100 -> container:80
docker run -P -d httpd                          # Publish all EXPOSEd ports to random host ports
docker run -p 127.0.0.1:8100:80 -d httpd        # Bind host port to localhost only
```

### Environment variables

```bash
docker run -e VAR=value <image>
docker run -e MYSQL_ROOT_PASSWORD=secret -d mysql
docker run --env-file ./app.env -d myapp        # Load env vars from file
```

### Restart policy

```bash
docker run --restart no -d <image>               # Default
docker run --restart unless-stopped -d <image>
docker run --restart always -d <image>
docker run --restart on-failure:5 -d <image>    # Max 5 retries
```

### Resource limits

```bash
docker run --memory 512m --cpus 1.5 -d myapp
docker update --memory 1g <container>           # Change limits on running container
```

### Health check (run time)

```bash
docker run --health-cmd="curl -f http://localhost/ || exit 1" \
  --health-interval=30s --health-retries=3 -d myapp
docker inspect --format='{{.State.Health.Status}}' <container>
```

### Common flags (quick reference)

```bash
docker run -d <image>                # Detached (background)
docker run -it <image> bash          # Interactive + TTY
docker run -p 8100:80 <image>        # Publish port host:container
docker run -P <image>                # Publish all exposed ports
docker run -e KEY=VAL <image>        # Environment variable
docker run --env-file ./app.env <image>   # Env vars from file
docker run -v dbvol:/data <image>    # Volume — see [Volumes](#volumes)
docker run --name myapp <image>      # Container name
docker run --network proj1 <image>   # Network — see [Networks](#networks)
docker run --rm -it <image> bash     # Remove container on exit
docker run -w /app <image>           # Working directory
docker run -u user:group <image>     # Run as specific user
docker run --entrypoint /bin/sh <image>   # Override ENTRYPOINT
docker run --hostname myhost <image> # Container hostname
docker run --add-host host:10.0.0.1 <image>   # Extra /etc/hosts entry
docker run -l key=value <image>      # Metadata label
```

---

<a id="containers-lifecycle"></a>

## Containers - Lifecycle


**`docker ps`** — short list of running containers. **`docker inspect`** — full JSON (config, mounts, networks, exit code). Use **`ps -a`** to see exited containers and their exit codes.

```bash
docker ps                            # Running containers (alias: docker container ls)
docker ps -a                         # All containers including exited
docker ps -q                         # IDs only
docker ps -l                         # Latest created container
docker ps -f "status=exited"         # Filter by status
docker ps -f "name=apache"           # Filter by name
docker ps --format "table {{.Names}}\t{{.Status}}"   # Custom output
docker start <container>             # Start stopped container
docker stop <container>              # Graceful stop (SIGTERM, then SIGKILL)
docker stop -t 5 <container>         # Stop with 5s grace period
docker kill <container>              # Immediate stop (SIGKILL)
docker kill -s HUP <container>       # Send specific signal
docker restart <container>           # Stop + start
docker pause <container>             # Pause processes
docker unpause <container>           # Resume
docker wait <container>              # Block until exit; print exit code
docker rename <old> <new>            # Rename container
docker rm <container>                # Remove stopped container
docker rm -f <container>             # Force remove running container
docker rm -v <container>             # Remove linked anonymous volumes
docker container prune               # Remove all stopped containers
```

**Note:** `docker exec` only works on **running** containers. `docker logs` and `docker inspect` work on stopped containers too.

### Container states — what you can do

<div class="container-state-flow">

<p class="csf-start"><code>docker create</code> / <code>docker run</code> ↓</p>

<table class="csf-table">
<tbody>
<tr>
  <td><span class="csf-box csf-created">created</span></td>
  <td class="csf-arrow"><span class="csf-label">start</span> →</td>
  <td><span class="csf-box csf-running">running</span></td>
  <td class="csf-arrow"><span class="csf-label">pause</span> ⇄ <span class="csf-label">unpause</span></td>
  <td><span class="csf-box csf-paused">paused</span></td>
</tr>
</tbody>
</table>

<table class="csf-table csf-table-sub">
<tbody>
<tr>
  <td><span class="csf-label">rm</span> ↓ <span class="csf-box csf-removed">removed</span></td>
  <td><span class="csf-label">stop</span> / <span class="csf-label">kill</span> / exit ↓ <span class="csf-box csf-exited">exited</span> · <span class="csf-label">start</span> → running</td>
  <td><span class="csf-label">rm</span> / <span class="csf-label">rm -f</span> ↓ <span class="csf-box csf-removed">removed</span></td>
</tr>
</tbody>
</table>

<p class="csf-note">from <strong>created</strong>, <strong>exited</strong>, or <strong>running</strong> (<code>rm -f</code>) → <strong>removed</strong> (image unchanged)</p>

</div>

| State | How you get there | Common commands |
|-------|-------------------|-----------------|
| **created** | `docker create` (not started yet) | `start`, `rm`, `inspect` |
| **running** | `docker run -d`, or `start` on stopped | `stop`, `kill`, `pause`, `restart`, `exec`, `attach`, `logs`, `stats`, `top`, `cp`, `inspect` |
| **paused** | `docker pause` on running | `unpause`, `stop`, `kill`, `inspect` |
| **exited** | `stop`, `kill`, or main process ended | `start`, `rm`, `logs`, `inspect`, `cp`, `commit` |
| **removed** | `docker rm` (container gone; image remains) | — |

**Image workflow** (build → run → share) is in [What and why Docker](#what-why-docker); **Hub push/pull** in [Docker Hub and Registry](#docker-hub-and-registry).

---

<a id="containers-inspect-and-logs"></a>

## Containers - Inspect and Logs


**`logs`** — application stdout/stderr. **`inspect`** — how Docker configured the container. **`stats`** — live CPU/memory. **`events`** — stream of daemon activity (create, die, pull, etc.).

```bash
docker inspect <container>              # Full JSON config (IP, mounts, env, etc.)
docker inspect -f '{{.NetworkSettings.IPAddress}}' <container>   # Legacy single IP
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' <container>
docker logs <container>                 # Stdout/stderr
docker logs -f <container>              # Follow (tail -f)
docker logs --tail 50 <container>       # Last 50 lines
docker logs --since 10m <container>     # Since 10 minutes ago
docker logs -t <container>              # With timestamps
docker top <container>                  # Running processes in container
docker stats                            # Live CPU/memory (all running)
docker stats <container>                # Live stats for one container
docker stats --no-stream <container>    # One-shot stats
docker port <container>                 # Port mappings
docker diff <container>                 # Changed files vs image
docker events                           # Stream real-time daemon events
docker events --filter "container=<name>"
```

---

<a id="exec-and-copy"></a>

## Exec and Copy


**`exec`** runs a new process inside an already **running** container (debug shell, one-off command). **`cp`** copies files between host and container without rebuilding the image.

```bash
docker exec -it <container> bash          # Shell in running container
docker exec -it <container> sh            # Alpine/minimal images
docker exec -u root <container> id      # Run as specific user
docker exec -w /app <container> ls      # Set working directory
docker exec <container> ls /app           # Single command (no -it)

docker cp <container>:/path/file ./local/path
docker cp ./local/file <container>:/path/
docker cp <container>:/etc/app ./backup/   # Copy directory
```

---

<a id="volumes"></a>

## Volumes


**Named volume** — managed by Docker, survives `docker rm` (best for databases). **Bind mount** — host path mapped into container (config, source code). **Anonymous volume** — removed with `docker rm -v` unless referenced elsewhere.

```bash
docker volume ls                     # List volumes
docker volume create dbvol           # Create named volume
docker volume inspect dbvol          # Mount point, driver, labels
docker volume rm dbvol               # Delete volume (must not be in use)
docker volume prune                  # Remove unused volumes
```

### Volumes at run time

```bash
docker run -v <volume>:<path-in-container> <image>
docker run -v dbvol:/var/lib/mysql -d mysql
docker run -v /host/path:/container/path <image>           # Bind mount
docker run -v /host/path:/container/path:ro <image>        # Read-only bind mount
docker run -v C:\data:/data <image>                        # Bind mount (Windows)
docker run -v /data <image>                                  # Anonymous — removed with docker rm -v
docker run -v vv1:/folder1 -v vv2:/folder2 myimage         # Multiple volumes
docker run --mount type=volume,source=dbvol,target=/data <image>   # Long syntax
```

**Persist data across container replacement:**

```bash
docker volume create dbvol
docker run --name db1 -e MYSQL_ROOT_PASSWORD=root -d -v dbvol:/var/lib/mysql mysql
docker rm -f db1
docker run --name db2 -e MYSQL_ROOT_PASSWORD=root -d -v dbvol:/var/lib/mysql mysql
# Data in dbvol survives container delete
```

---

<a id="networks"></a>

## Networks


Default **`bridge`** network isolates containers unless linked. **Custom bridge** (`docker network create`) gives **DNS by container name** — containers reach each other as `http://apache7`, not `localhost`.

```bash
docker network ls                    # bridge, host, none, custom
docker network create proj1          # User-defined bridge
docker network create --driver bridge --subnet 172.20.0.0/16 proj2   # Custom subnet
docker network inspect proj1         # Subnet, connected containers
docker network connect proj1 myapp   # Attach running container
docker network disconnect proj1 myapp   # Detach
docker network rm proj1              # Remove unused network
docker network prune                 # Remove unused networks
```

### Network at run time

```bash
docker run --network <network> --name apache7 -d httpd
docker run --network host -d myapp              # Host network (Linux; limited on Docker Desktop/Mac)
docker run --network none -d myapp              # No networking
```

**Example — DNS by container name on a custom network:**

```bash
docker network create proj1
docker run --name apache7 --network proj1 -d httpd
curl http://apache7                  # Same network: resolve by container name
```

**Network drivers (common):** `bridge` (default), `host`, `none`, `overlay` (Swarm/multi-host).

**DNS on custom bridge:** container `--name` is a hostname for other containers on that network.

---

<a id="build-dockerfile"></a>

## Build (Dockerfile)


**Build context** (usually `.`) is the folder sent to the daemon — only files in context can be `COPY`/`ADD`. Smaller context (`.dockerignore`) means faster, safer builds.

```bash
docker build -t <name>:<tag> .                    # Build from Dockerfile in current dir
docker build -t myapp:1.0 -f Dockerfile.prod .    # Custom Dockerfile path
docker build --no-cache -t myapp:1.0 .            # Ignore cache
docker build --build-arg VERSION=1.0 -t myapp .   # Pass build-time args
docker build --target stage1 -t myapp:stage1 .    # Multi-stage: build one stage only
docker buildx build -t myapp:1.0 --platform linux/amd64 .   # Cross-platform (BuildKit)
docker builder prune                              # Clear build cache
```

### `.dockerignore`

Same idea as `.gitignore` — excludes files from build context (faster builds, no secrets in context):

```
node_modules
.git
*.log
.env
```

### Dockerfile instructions (reference)

```dockerfile
FROM image:tag          # Base image; multi-stage uses multiple FROM
RUN command             # Execute at build time
COPY src dst            # Copy from build context (preferred)
ADD src dst             # Copy + optional tar extract / URL
WORKDIR /path           # Set working directory
ENV KEY=val             # Environment variable (build + run)
ARG KEY=default         # Build-time only (--build-arg overrides)
EXPOSE 8080             # Document port (does not publish to host)
VOLUME /data            # Declare mount point
CMD ["cmd"]             # Default at run; overridden by extra args on docker run
ENTRYPOINT ["cmd"]      # Fixed executable; docker run args append to CMD/ENTRYPOINT
USER appuser            # Run as non-root
HEALTHCHECK --interval=30s CMD curl -f http://localhost/ || exit 1   # Health probe
LABEL key="value"       # Image metadata
ONBUILD RUN ...         # Trigger when others build FROM this image
STOPSIGNAL SIGTERM      # Signal on docker stop
```

```bash
docker run -e APP_ENV=prod myapp:1.0              # Override ENV at runtime
docker run --entrypoint /bin/sh -it myapp         # Override ENTRYPOINT for debug
```

### Multi-stage build (pattern)

```dockerfile
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -q package -DskipTests

FROM eclipse-temurin:17-jre
COPY --from=build /app/target/*.jar /app/app.jar
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

---

<a id="docker-hub-and-registry"></a>

## Docker Hub and Registry


Docker Hub (`hub.docker.com`) is the default public registry. CLI commands work with Docker Hub and any compatible registry (Harbor, ECR, ACR, GCR, etc.) by changing the image hostname.

### Authentication

```bash
docker login                                    # Prompt: Docker Hub (index.docker.io)
docker login -u <username>                      # Explicit username
docker login -u <username> --password-stdin     # Secure CI/CD (pipe password, no echo)
echo $env:DOCKER_TOKEN | docker login -u myuser --password-stdin   # PowerShell

docker login registry.example.com               # Private registry
docker logout
docker logout registry.example.com
```

Credentials are stored in `~/.docker/config.json` (Windows: `%USERPROFILE%\.docker\config.json`).

### Search and discover (Hub)

```bash
docker search nginx                             # Search Docker Hub (CLI; limited vs web UI)
docker search --filter is-official=true nginx   # Official images only
docker search --filter stars=100 mysql          # Minimum star count
```

Browse tags and docs on the web: `https://hub.docker.com/_/nginx/tags`

### Pull workflow

```bash
docker pull nginx                               # Official: library/nginx:latest
docker pull nginx:1.27-alpine                   # Specific tag
docker pull myuser/private-app:1.0              # User/org repository
docker pull my.registry.io/team/app:1.0         # Private registry host

# Same image, different tags (layers shared when possible)
docker pull myuser/myapp:1.0
docker pull myuser/myapp:latest
```

**Anonymous pull limits:** Docker Hub rate-limits unauthenticated pulls; `docker login` increases limits.

### Tag and push workflow (publish your image)

```bash
# 1. Build locally
docker build -t myapp:1.0 .

# 2. Tag for Docker Hub (username/repo:tag)
docker tag myapp:1.0 myuser/myapp:1.0
docker tag myapp:1.0 myuser/myapp:latest          # Optional second tag

# 3. Login (once per session / CI job)
docker login -u myuser

# 4. Push (repository must exist on Hub, or auto-create on first push for user repos)
docker push myuser/myapp:1.0
docker push myuser/myapp:latest

# Push all tags for a repository
docker push myuser/myapp --all-tags
```

Create the repository first on Hub (optional): **Repositories -> Create Repository** -> set name `myapp`, visibility Public/Private.

### Pull your own / team images

```bash
docker pull myuser/myapp:1.0
docker run -d -p 8080:8080 myuser/myapp:1.0
```

### Private registry (non-Docker Hub)

```bash
docker tag myapp:1.0 registry.example.com/team/myapp:1.0
docker login registry.example.com
docker push registry.example.com/team/myapp:1.0
docker pull registry.example.com/team/myapp:1.0
```

### Immutable images (digest)

```bash
docker pull myuser/myapp@sha256:abc123...
docker inspect myuser/myapp:1.0 --format='{{index .RepoDigests 0}}'
```

Use digests in production instead of floating tags like `latest`.

---

<a id="docker-compose"></a>

## Docker Compose


**Compose** runs multi-container apps from one YAML file: builds/pulls images, creates a private network, wires env/volumes/ports. One project = one default network; **service names are hostnames**.

```bash
docker compose up                    # Create and start services
docker compose up -d                 # Detached
docker compose up -d --build         # Rebuild images then start
docker compose up --scale web=3      # Scale service (bridge limits apply)
docker compose down                  # Stop and remove containers, networks
docker compose down -v               # Also remove named volumes
docker compose down --rmi local      # Remove images built by compose
docker compose ps                    # List service containers
docker compose ps -a                 # Include stopped
docker compose logs                  # All services
docker compose logs -f web           # Follow one service
docker compose build                 # Build images in compose file
docker compose build --no-cache      # Build without cache
docker compose pull                  # Pull images from Hub / registry
docker compose push                  # Push built images (Compose v2+)
docker compose restart               # Restart services
docker compose stop                  # Stop without removing
docker compose start                 # Start stopped services
docker compose exec web bash         # Shell in service container
docker compose run --rm web sh       # One-off command (new container)
docker compose config                # Validate and print resolved YAML
docker compose config --quiet        # Exit 0 if valid only
docker compose ls                    # List compose projects
docker compose cp web:/path ./local  # Copy from service container
docker compose watch                 # Rebuild/restart on file changes (v2.22+)
```

**Legacy CLI (older installs):** `docker-compose` instead of `docker compose`.

### Minimal `docker-compose.yml` pattern

```yaml
services:
  app:
    image: myspringapp:1.0
    # build: .                    # Alternative: build from Dockerfile
    environment:
      db_conn: user:pwd@my-mysql:3306/mydb
    ports:
      - "8080:8080"
    depends_on:
      - my-mysql
    env_file:
      - .env
    volumes:
      - appdata:/data
    restart: unless-stopped
  my-mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: myroot
      MYSQL_DATABASE: mydb
      MYSQL_USER: appuser
      MYSQL_PASSWORD: db_secret
    volumes:
      - dbvol:/var/lib/mysql
volumes:
  dbvol:
  appdata:
```

Service names (`my-mysql`) are hostnames on the default Compose network.

### Compose + Docker Hub

```yaml
services:
  web:
    image: myuser/myapp:1.0    # for pull/push from Hub
    # build: .                 # Uncomment to build locally instead of pull
```

```bash
docker compose pull             # Pull images listed under services.*.image
docker compose build            # Build when compose file has build: (uses image: as tag)
docker compose push             # Push services that have image: set
```

---

<a id="docker-swarm-service"></a>

## Docker Swarm (docker service)


Orchestrates replicated **services** (tasks), not single containers. Requires `docker swarm init` first.

**Not** `sudo service docker start` (see [Docker daemon](#docker-daemon-service)). **No** `docker service start`.

### Enable Swarm

```bash
docker swarm init                              # This node becomes manager
docker swarm join --token <TOKEN> <MANAGER-IP>:2377   # Worker joins (use token from join-token)
docker swarm join-token worker                 # Show join command again
docker swarm leave                             # Leave swarm (on node)
docker node ls                                 # List nodes in swarm
```

### Service commands

```bash
docker service create --name web --replicas 3 -p 8080:80 nginx:alpine   # Deploy app
docker service ls
docker service ps web                          # Tasks for service
docker service inspect web
docker service logs web
docker service logs -f web
docker service scale web=5                     # Scale replicas
docker service scale web=0                     # Scale to zero
docker service update --image nginx:1.27 web   # Rolling image update
docker service update --force web              # Restart all tasks
docker service rm web                          # Remove service
```

### Stack (Compose on Swarm)

```bash
docker stack deploy -c docker-compose.yml mystack
docker stack ls
docker stack services mystack
docker stack ps mystack
docker stack rm mystack
```

Multi-host Swarm often uses an **overlay** network: `docker network create -d overlay <name>`.

---

<a id="cleanup-and-system"></a>

## Cleanup and System


**Prune** removes unused objects — safe for dangling images; **`prune -a --volumes`** can delete data you still need. Check with **`docker system df`** first.

```bash
docker system df                     # Disk usage (images, containers, volumes)
docker system df -v                  # Verbose per-object breakdown
docker system prune                  # Stopped containers, dangling images, unused networks
docker system prune -a               # Also remove unused images
docker system prune -a --volumes     # Include unused volumes (destructive)
docker system prune -f               # No confirmation prompt
docker system events                 # Stream daemon events (alias: docker events)
```

### Full cleanup — use with care

Stops and removes **all** containers, then prunes images and volumes. Destructive — use only when resetting a dev machine.

**Linux / Git Bash:**

```bash
docker stop $(docker ps -aq) 2>/dev/null
docker rm $(docker ps -aq) 2>/dev/null
docker system prune -a --volumes -f
```

**PowerShell (Windows):**

```powershell
docker ps -aq | ForEach-Object { docker stop $_ }
docker ps -aq | ForEach-Object { docker rm $_ }
docker system prune -a --volumes -f
```

### Contexts (multiple daemons / remote)

**Context** switches which daemon the CLI talks to (local Desktop, remote SSH host, etc.) — similar in spirit to `kubectl` contexts.

```bash
docker context ls
docker context use desktop-linux
docker context create remote --docker host=ssh://user@host
```

---

<a id="quick-recipes"></a>

## Quick Recipes


### Apache on custom port

```bash
docker run -p 8100:80 --name apache1 -d httpd
curl http://localhost:8100
docker exec -it apache1 bash
echo "Hello" > htdocs/index.html
exit
```

### Ubuntu - interactive vs one-shot

```bash
docker run ubuntu:18.04              # Creates container, exits immediately
docker run -it ubuntu:18.04 bash     # Stay in shell; exit stops container
docker run --name app1 -d httpd
docker exec -it app1 bash            # Container keeps running after exit
```

### MySQL with named volume

```bash
docker volume create dbvol
docker run --name my-mysql \
  -v dbvol:/var/lib/mysql \
  -e MYSQL_ROOT_PASSWORD=my-secret-pw \
  -e MYSQL_DATABASE=appdb \
  -e MYSQL_USER=appuser \
  -e MYSQL_PASSWORD=db_secret \
  -d mysql
```

### Publish image to Docker Hub (end-to-end)

```bash
docker build -t myapp:1.0 .
docker tag myapp:1.0 myuser/myapp:1.0
docker login -u myuser
docker push myuser/myapp:1.0
# On another machine:
docker pull myuser/myapp:1.0
docker run -d -p 8080:8080 myuser/myapp:1.0
```

---

<a id="common-errors"></a>

## Common errors, mistakes and troubleshooting


| Error / symptom | Likely cause | What to do |
|-----------------|--------------|------------|
| **Cannot connect to the Docker daemon** | Engine not running or wrong context | Start Docker Desktop / `systemctl start docker`; `docker context ls` — see [Docker daemon](#docker-daemon-service) |
| **permission denied** on `/var/run/docker.sock` | User not in `docker` group (Linux) | `sudo usermod -aG docker $USER` then re-login; or `sudo docker` |
| **port is already allocated** | Host port in use | `docker ps`; `netstat -tuln` / `ss -tuln` on host port; change `-p` or stop other container |
| **Conflict. The container name is already in use** | Name taken | `docker rm <name>` or new `--name` |
| **no space left on device** | Disk full (images, layers, logs) | `docker system df -v`; [Cleanup](#cleanup-and-system) — prune unused objects |
| **OCI runtime exec failed / executable file not found** | Wrong shell (`bash` vs `sh`) or missing binary | `docker exec -it <c> sh`; check image base (Alpine has no `bash`) |
| **exec / attach fails** | Container not **running** | `docker ps -a`; `docker logs`; `docker start` |
| **Container exits immediately** | No long-running CMD; crash; misconfigured entrypoint | `docker logs`; run with `--entrypoint /bin/sh -it` to debug |
| **Restarting (N) loop** | App crashes on start; bad config | `docker logs --tail 100`; fix env/volume/CMD; check health probe |
| **unhealthy** (health check) | Probe URL/path wrong or app slow to start | `docker inspect --format='{{json .State.Health}}' <c>`; fix `--health-cmd` or start period |
| **OOMKilled: true** | Out of memory | `docker inspect`; raise `--memory` or fix leak; `docker stats` while running |
| **exec format error** / wrong architecture | Image arch ≠ host (arm64 vs amd64) | `docker info` (Architecture); pull/build for correct `--platform` |
| **Connection refused** in browser | Port not published or app binds `127.0.0.1` only | `docker port`; app must listen on `0.0.0.0` inside container |
| **Can't reach service via `localhost`** (container-to-container) | `localhost` is the container itself | Use container/service **name** on shared network — [Networks](#networks) |
| **Could not resolve host** | Default bridge — no DNS by name | Custom network or Compose; `docker network inspect` |
| **pull access denied / manifest unknown** | Private repo, bad tag, not logged in | `docker login`; verify tag on registry |
| **toomanyrequests** (Hub) | Pull rate limit | `docker login`; mirror/cache in CI |
| **denied / unauthorized** on push | Wrong namespace or no login | `docker login`; tag `youruser/repo:tag` |
| **repository does not exist** | Typo or repo not on Hub | Create repo or fix tag |
| **no such file** on bind mount | Wrong host path (Windows/Linux) | Absolute path; prefer named volumes for DBs |
| **Permission denied** on volume file | UID/GID mismatch | `ls -la` on host path; `-u uid:gid` or fix permissions |
| **Changes lost after restart** | Wrote to container layer, not volume/image | Volumes for data; rebuild image for code |
| **`:latest` surprise** | Tag moved to new image | Pin version tag or digest |
| **`compose down -v` wiped DB** | `-v` removes named volumes | Omit `-v` unless reset intended |
| **Build fails: COPY failed** | File not in build context | Check path; `.dockerignore` may exclude it |
| **Build uses stale cache** | Layer cached from old Dockerfile | `docker build --no-cache` |
| **Confused `docker start` vs engine** | `docker start` = container only | `systemctl start docker` / Docker Desktop |
| **Confused `docker service` vs engine** | Swarm ≠ systemd `service docker` | [Swarm](#docker-swarm-service) vs [daemon](#docker-daemon-service) |

---

<a id="tips"></a>

## Tips


- **Image vs container:** changing a running container does not change the image — `commit` or rebuild with Dockerfile to persist changes.
- **Name containers** (`--name`) for easier `exec`, `logs`, and `inspect`.
- **`docker ps -a`** shows why a container exited (`Exited (0)` vs error code).
- **Volumes** persist data; **container writable layer** is lost on `rm` unless you `commit` or use volumes.
- **`-d` vs `-it`:** detached for servers; interactive for shells and installers.
- **Compose service DNS:** use service name as hostname (`my-mysql:3306`), not `localhost` from another container.
- On **Windows**, use `localhost:<host-port>` in the browser for `-p` mappings.
- **Docker Hub:** image name for push must be `your-dockerhub-username/repository:tag`.
- **CMD vs ENTRYPOINT:** ENTRYPOINT defines the main process; CMD supplies default arguments (see [Build](#build-dockerfile)).
- Use **`--password-stdin`** in scripts; never commit passwords in plain text.
- **Pin tags in production:** avoid `:latest` in Compose and deploy scripts — use `myapp:1.2.3` or a digest so restarts pull the same bits.
- **`.dockerignore`:** exclude `node_modules`, `.git`, logs, and `.env` from build context — faster builds and fewer leaked secrets.
- **Dockerfile layer order:** put slow-changing steps first (`FROM`, install deps) and `COPY` app code last so cache hits on rebuild.
- **Multi-stage builds:** compile in a fat builder stage, copy only the artifact into a slim runtime image (smaller attack surface and pull size).
- **Run as non-root:** set `USER` in the Dockerfile; avoid `-u root` in production unless you have a specific reason.
- **Custom networks:** containers on the default bridge cannot resolve each other by name — use `docker network create` or Compose’s default network.
- **`--restart unless-stopped`:** keeps long-running services up after reboot; pair with health checks for apps that can hang.
- **Graceful stop:** `docker stop` sends SIGTERM first (configurable with `-t`); use `kill` only when stop hangs.
- **Before prune:** run `docker system df` — `prune -a --volumes` can delete images and volumes you still need.
- **`compose down -v`:** removes named volumes — fine for dev resets, dangerous if that volume holds database data.
- **Debug order:** `docker logs` → `docker inspect` → see [Common errors, mistakes and troubleshooting](#common-errors) table.
- **Prefer `COPY` over `ADD`:** use `ADD` only when you need tar auto-extract or remote URL fetch.
- **Publish vs expose:** `-p` maps to the host; Dockerfile `EXPOSE` is documentation only until you publish at run time.

---

<a id="alternatives-competitors"></a>

## Alternatives and competitors


Docker popularized containers; many tools use the same **OCI image** format. You do not always need the Docker daemon to build or run them.


| Tool | What it is | vs Docker |
|------|------------|-----------|
| **Podman** | Container engine + CLI (Red Hat / CNCF) | **Daemonless** — no background `dockerd`; supports **rootless**; `podman` commands often mirror `docker` |
| **containerd** | Core container runtime (CNCF) | Lower level — **Docker uses containerd** under the hood; Kubernetes nodes often run containerd or CRI-O directly |
| **CRI-O** | OCI runtime for Kubernetes | No general-purpose `docker run` workflow — built for **K8s CRI** only |
| **LXC / LXD** | Linux system containers | Full OS-like environments; less “single app per container” than Docker’s typical model |
| **Buildah / Skopeo** | Build and copy images (Podman stack) | Build and push/pull **without** a long-running daemon |
| **Kubernetes** | Container orchestration | Not a Docker replacement on one laptop — runs OCI images across a **cluster** (scheduling, scale, rollouts) |
| **Docker Swarm** | Docker’s built-in orchestration | Same CLI ecosystem; simpler than K8s, less common in large production |
| **Nomad** | HashiCorp orchestrator | Runs containers and other workloads; alternative to Swarm/K8s |

**In practice:** Docker (or Podman) for **build and run on a host**; Kubernetes (or Swarm/Nomad) when you need **many hosts and automated recovery**. Images built with Docker usually run on Podman and in Kubernetes without change.
