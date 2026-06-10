# Dev Quick Reference

Personal quick reference guides for day-to-day development — commands, concepts, pitfalls, and recipes. Each guide is a standalone Markdown file (print-friendly HTML styling included).

**Prepared by:** Amit Rupanwar

## Guides by topic

| Topic | Guide | Description |
|-------|-------|-------------|
| **Java** | [Java Quick Reference Guide](java/Java-Quick-Reference-Guide.md) | JVM, OOP, collections, Java 8–26, pitfalls, and deep dives |
| | [Java Code Quality Guide](java/Java-Code-Quality-Guide.md) | Do's, don'ts, and habits to avoid production issues |
| **Docker** | [Docker Quick Reference Guide](docker/Docker-Quick-Reference-Guide.md) | Images, containers, Compose, Swarm, and troubleshooting |
| **Kubernetes** | [Kubernetes Quick Reference Guide](kubernetes/Kubernetes-Quick-Reference-Guide.md) | kubectl, workloads, networking, YAML, and troubleshooting |
| **System design** | [system-design/](system-design/) | Architecture and design patterns *(coming soon)* |
| **Troubleshooting** | [troubleshooting/](troubleshooting/) | Index of error-handling and debugging sections across guides |

---

## Java

**Files:**

- [java/Java-Quick-Reference-Guide.md](java/Java-Quick-Reference-Guide.md) — language reference
- [java/Java-Code-Quality-Guide.md](java/Java-Code-Quality-Guide.md) — do's, don'ts, and code review checklist

### Java Quick Reference Guide

- [Introduction](java/Java-Quick-Reference-Guide.md#introduction)
- [JVM and program structure](java/Java-Quick-Reference-Guide.md#jvm-program-structure)
- [Types, operators, and control flow](java/Java-Quick-Reference-Guide.md#types-operators-control)
- [Strings and wrappers](java/Java-Quick-Reference-Guide.md#strings-wrappers)
- [OOP — classes, inheritance, polymorphism](java/Java-Quick-Reference-Guide.md#oop-basics)
- [Interfaces, abstract classes, and enums](java/Java-Quick-Reference-Guide.md#interfaces-abstract)
- [Modifiers and object methods](java/Java-Quick-Reference-Guide.md#modifiers-object-methods)
- [Generics (basics)](java/Java-Quick-Reference-Guide.md#generics)
- [Collections framework](java/Java-Quick-Reference-Guide.md#collections)
- [Lambdas and functional interfaces (Java 8)](java/Java-Quick-Reference-Guide.md#lambdas-functional)
- [Streams API (Java 8)](java/Java-Quick-Reference-Guide.md#streams)
- [Optional and java.time (Java 8)](java/Java-Quick-Reference-Guide.md#optional-datetime)
- [Exceptions and I/O](java/Java-Quick-Reference-Guide.md#exceptions-io)
- [Multithreading basics](java/Java-Quick-Reference-Guide.md#multithreading)
- [Java 9 through 26 — version guide](java/Java-Quick-Reference-Guide.md#java-version-guide)
- [Common pitfalls and mistakes](java/Java-Quick-Reference-Guide.md#common-pitfalls)
- [Quick Recipes](java/Java-Quick-Reference-Guide.md#quick-recipes)
- [Core deep dives](java/Java-Quick-Reference-Guide.md#deep-dives)
- [Tricks and shortcuts](java/Java-Quick-Reference-Guide.md#tricks)
- [Tricky questions (with answers)](java/Java-Quick-Reference-Guide.md#tricky-questions)
- [Tips](java/Java-Quick-Reference-Guide.md#tips)

### Java Code Quality Guide

- [How to use this guide](java/Java-Code-Quality-Guide.md#how-to-use)
- [Naming and readability](java/Java-Code-Quality-Guide.md#naming-readability)
- [Null safety and validation](java/Java-Code-Quality-Guide.md#null-safety)
- [Collections, generics, and objects](java/Java-Code-Quality-Guide.md#collections-generics)
- [Exceptions and error handling](java/Java-Code-Quality-Guide.md#exceptions)
- [Concurrency and threading](java/Java-Code-Quality-Guide.md#concurrency)
- [Streams, lambdas, and Optional](java/Java-Code-Quality-Guide.md#streams-lambdas)
- [OOP, APIs, and design](java/Java-Code-Quality-Guide.md#oop-design)
- [I/O, resources, and time](java/Java-Code-Quality-Guide.md#io-resources)
- [Security and data handling](java/Java-Code-Quality-Guide.md#security)
- [Logging, testing, and maintainability](java/Java-Code-Quality-Guide.md#logging-testing)
- [Money, numbers, and precision](java/Java-Code-Quality-Guide.md#money-numbers)
- [API, JSON, and external boundaries](java/Java-Code-Quality-Guide.md#api-json)
- [Performance smells](java/Java-Code-Quality-Guide.md#performance)
- [Anti-pattern quick reference](java/Java-Code-Quality-Guide.md#anti-patterns)
- [Code review checklist](java/Java-Code-Quality-Guide.md#review-checklist)

## Docker

**File:** [docker/Docker-Quick-Reference-Guide.md](docker/Docker-Quick-Reference-Guide.md)

- [What and why Docker](docker/Docker-Quick-Reference-Guide.md#what-why-docker)
- [Info and Version](docker/Docker-Quick-Reference-Guide.md#info-and-version)
- [Docker daemon (Linux)](docker/Docker-Quick-Reference-Guide.md#docker-daemon-service)
- [Images](docker/Docker-Quick-Reference-Guide.md#images)
- [Containers - Run](docker/Docker-Quick-Reference-Guide.md#containers-run)
- [Containers - Lifecycle](docker/Docker-Quick-Reference-Guide.md#containers-lifecycle)
- [Containers - Inspect and Logs](docker/Docker-Quick-Reference-Guide.md#containers-inspect-and-logs)
- [Exec and Copy](docker/Docker-Quick-Reference-Guide.md#exec-and-copy)
- [Volumes](docker/Docker-Quick-Reference-Guide.md#volumes)
- [Networks](docker/Docker-Quick-Reference-Guide.md#networks)
- [Build (Dockerfile)](docker/Docker-Quick-Reference-Guide.md#build-dockerfile)
- [Docker Hub and Registry](docker/Docker-Quick-Reference-Guide.md#docker-hub-and-registry)
- [Docker Compose](docker/Docker-Quick-Reference-Guide.md#docker-compose)
- [Docker Swarm (docker service)](docker/Docker-Quick-Reference-Guide.md#docker-swarm-service)
- [Cleanup and System](docker/Docker-Quick-Reference-Guide.md#cleanup-and-system)
- [Quick Recipes](docker/Docker-Quick-Reference-Guide.md#quick-recipes)
- [Common errors, mistakes and troubleshooting](docker/Docker-Quick-Reference-Guide.md#common-errors)
- [Tips](docker/Docker-Quick-Reference-Guide.md#tips)
- [Alternatives and competitors](docker/Docker-Quick-Reference-Guide.md#alternatives-competitors)

## Kubernetes

**File:** [kubernetes/Kubernetes-Quick-Reference-Guide.md](kubernetes/Kubernetes-Quick-Reference-Guide.md)

- [What and why Kubernetes](kubernetes/Kubernetes-Quick-Reference-Guide.md#what-why-kubernetes)
- [Cluster, kubectl, and local development](kubernetes/Kubernetes-Quick-Reference-Guide.md#cluster-kubectl)
- [Get, describe, and namespaces](kubernetes/Kubernetes-Quick-Reference-Guide.md#get-describe)
- [Pods](kubernetes/Kubernetes-Quick-Reference-Guide.md#pods)
- [Deployments, scale, and rollouts](kubernetes/Kubernetes-Quick-Reference-Guide.md#deployments)
- [Services and labels](kubernetes/Kubernetes-Quick-Reference-Guide.md#services)
- [Exec, logs, and port-forward](kubernetes/Kubernetes-Quick-Reference-Guide.md#exec-logs)
- [YAML apply and delete](kubernetes/Kubernetes-Quick-Reference-Guide.md#yaml-apply)
- [ConfigMaps and Secrets](kubernetes/Kubernetes-Quick-Reference-Guide.md#configmaps-secrets)
- [Storage, quotas, and limits](kubernetes/Kubernetes-Quick-Reference-Guide.md#storage)
- [Ingress (overview)](kubernetes/Kubernetes-Quick-Reference-Guide.md#ingress)
- [Cleanup and System](kubernetes/Kubernetes-Quick-Reference-Guide.md#cleanup-and-system)
- [Common errors, mistakes and troubleshooting](kubernetes/Kubernetes-Quick-Reference-Guide.md#common-errors)
- [Quick Recipes](kubernetes/Kubernetes-Quick-Reference-Guide.md#quick-recipes)
- [Tips](kubernetes/Kubernetes-Quick-Reference-Guide.md#tips)
- [Alternatives and competitors](kubernetes/Kubernetes-Quick-Reference-Guide.md#alternatives-competitors)

## Repository layout

```
dev-quick-ref/
├── README.md
├── java/
├── docker/
├── kubernetes/
├── system-design/
└── troubleshooting/
```
