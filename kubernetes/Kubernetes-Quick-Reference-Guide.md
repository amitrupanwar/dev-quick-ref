<style>
@media screen {
  body { color: #111; line-height: 1.5; font-family: system-ui, Segoe UI, Roboto, sans-serif; }
  .cover-page { text-align: center; padding: 4em 1.5em 3em; margin-bottom: 1em; border-bottom: 2px solid #111; }
  .cover-page h1 { border: none; font-size: 2.2em; margin: 0.5em 0 0; padding: 0; letter-spacing: -0.02em; }
  .cover-logo { display: block; margin: 0 auto 1.25em; width: 320px; max-width: 90%; height: auto; }
  .cover-author { font-size: 1.1em; margin-top: 2.5em; color: #333; }
  h2 { border-left: 4px solid #326ce5; padding-left: 0.55em; margin-top: 1.5em; margin-bottom: 0.6em; }
  h3 { margin-top: 1em; margin-bottom: 0.4em; font-size: 1.05em; color: #222; }
  h2 + ol { margin: 0 0 1.5em 0; padding-left: 1.6em; }
  h2 + ol li, nav.print-toc ol li { margin: 0.4em 0; }
  h2 + ol a, nav.print-toc a { color: #1d4ed8; text-decoration: none; }
  h2 + ol a:hover, nav.print-toc a:hover { text-decoration: underline; }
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
  @page {
    size: A4;
    margin: 14mm 14mm 14mm 14mm;
  }
  @page :first {
    margin-bottom: 14mm;
  }
  * { color: #000 !important; box-shadow: none !important; }
  body { background: transparent !important; }
  .cover-page { page-break-after: always; min-height: 85vh; padding-top: 20vh; border-bottom: 1pt solid #000; background: transparent !important; }
  .cover-page h1 { font-size: 22pt; }
  .cover-logo { width: 280px; max-width: 85%; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .cover-author { font-size: 14pt; }
  /* Each major section (h2) starts on a new page; web view unchanged */
  h2 {
    border-left: 3pt solid #000;
    padding-left: 0.4em;
    font-size: 13pt;
    break-before: page;
    page-break-before: always;
    break-after: avoid;
    page-break-after: avoid;
  }
  h2:first-of-type,
  h2.no-print-break {
    break-before: avoid;
    page-break-before: avoid;
  }
  h3 {
    break-after: avoid;
    page-break-after: avoid;
    font-size: 11pt;
  }
  h2 + p, h2 + ul, h2 + ol, h3 + p, h3 + ul {
    break-before: avoid;
    page-break-before: avoid;
  }
  h2 + ol { page-break-inside: avoid; margin-bottom: 1em; }
  nav.print-toc { page-break-inside: avoid; margin-bottom: 1em; }
  nav.print-toc ol { margin: 0; padding-left: 1.6em; font-size: 9.5pt; list-style: decimal; }
  nav.print-toc a {
    text-decoration: none;
    color: #000 !important;
  }
  table, th, td { border: 1pt solid #000 !important; }
  th { background: #ddd !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  pre {
    border: 1pt solid #000 !important;
    background: #eee !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
    break-inside: avoid;
    page-break-inside: avoid;
    font-size: 8pt;
    white-space: pre-wrap;
    word-wrap: break-word;
  }
  table { break-inside: avoid; page-break-inside: avoid; font-size: 9pt; }
  a { text-decoration: underline; }
  a[href^="#"]::after { content: ""; }
}
</style>

<div class="cover-page">

<img class="cover-logo" src="kubernetes_logo_icon_168360.svg" alt="Kubernetes" />

<h1>Kubernetes Quick Reference Guide</h1>

<p class="cover-author"><strong>Prepared by:</strong> Amit Rupanwar</p>

</div>

---

<h2 class="no-print-break">Table of Contents</h2>

<nav class="print-toc">
<ol>
<li><a href="#what-why-kubernetes">What and why Kubernetes</a></li>
<li><a href="#cluster-kubectl">Cluster, kubectl, and local development</a></li>
<li><a href="#get-describe">Get, describe, and namespaces</a></li>
<li><a href="#pods">Pods</a></li>
<li><a href="#deployments">Deployments, scale, and rollouts</a></li>
<li><a href="#services">Services and labels</a></li>
<li><a href="#exec-logs">Exec, logs, and port-forward</a></li>
<li><a href="#yaml-apply">YAML apply and delete</a></li>
<li><a href="#configmaps-secrets">ConfigMaps and Secrets</a></li>
<li><a href="#storage">Storage, quotas, and limits</a></li>
<li><a href="#ingress">Ingress (overview)</a></li>
<li><a href="#cleanup-and-system">Cleanup and System</a></li>
<li><a href="#common-errors">Common errors, mistakes and troubleshooting</a></li>
<li><a href="#quick-recipes">Quick Recipes</a></li>
<li><a href="#tips">Tips</a></li>
<li><a href="#alternatives-competitors">Alternatives and competitors</a></li>
</ol>
</nav>

---

<h2 id="what-why-kubernetes">What and why Kubernetes</h2>

### What is Kubernetes?

**Kubernetes (K8s)** is an open-source **container orchestration** platform (CNCF). It runs on a **cluster** of machines and manages containerized apps at scale — scheduling, networking, scaling, and recovery — using declarative configuration (YAML) and an API.

You still package apps as **container images** (Docker/OCI). Kubernetes decides **where** and **how many** containers run, and keeps **desired state** matched to **actual state**.

### Why use it? (vs running many containers with Docker alone)


| Docker alone                            | Kubernetes                                                 |
| --------------------------------------- | ---------------------------------------------------------- |
| One host, many `docker run` commands    | Many nodes, one cluster view                               |
| Manual scale and recovery               | **Desired replicas** — if a pod dies, a new one is created |
| Ad-hoc networks per host                | **Services**, DNS, and stable names across the cluster     |
| Scripts to deploy updates               | **Rollouts** and rollbacks for Deployments                 |
| Hard to separate teams/envs on one host | **Namespaces** for isolation                               |


**Example:** 100 CRM containers on one machine is painful with plain Docker; on Kubernetes you declare `replicas: 100` on a Deployment and the control plane maintains that count.

### Kubernetes components (basic)


| Component | Role |
|-----------|------|
| **kubectl** | CLI you type — sends requests to the **API server** (not part of the control plane itself) |
| **Control plane** | API server, scheduler, controllers — keeps **desired state** matched to **actual state** |
| **Node (kubelet)** | Agent on each worker; runs pods and reports health to the control plane |
| **Pod** | Smallest deployable unit — one or more containers sharing network and storage |
| **Deployment** | Declares desired replicas and **rolling updates** for stateless apps |
| **ReplicaSet** | Ensures the right number of pod replicas (usually managed by a Deployment) |
| **Service** | Stable cluster IP and DNS name to reach pods (ClusterIP, NodePort, LoadBalancer) |
| **ConfigMap / Secret** | Non-sensitive config and secrets injected into pods |
| **PV / PVC** | Persistent volumes and claims for data that outlives a pod |
| **Namespace** | Logical isolation for teams or environments on one cluster |
| **Ingress** | HTTP/HTTPS routing from outside the cluster to Services |

### How the pieces connect (short)

```
YAML manifests  →  kubectl apply  →  API server  →  controllers  →  pods on nodes
                                         ↓
                                    Service (DNS)
                                         ↓
                           Ingress / NodePort / LoadBalancer
```

- **Context:** `kubectl config use-context` picks cluster, user, and default namespace — wrong context looks like “cluster is broken” (see [Cluster and kubectl](#cluster-kubectl)).
- **Pod vs Deployment:** deleting a pod owned by a Deployment recreates it; change the Deployment or scale to zero to remove workloads.
- **OCI images:** Kubernetes runs the same container images built with Docker or Podman — the runtime on nodes is often **containerd** or **CRI-O**, not the Docker daemon.

---

<h2 id="cluster-kubectl">Cluster, kubectl, and local development</h2>

**Context** (in `~/.kube/config`) picks which cluster, user, and default namespace you target.

```bash
kubectl version                      # Client and server versions
kubectl cluster-info                 # API server, CoreDNS, etc.
kubectl get nodes                    # Cluster nodes (Ready status)
kubectl get nodes -o wide            # Nodes with IP and OS info
kubectl config current-context       # Active cluster + user + default namespace
kubectl config get-contexts          # List all contexts
kubectl config use-context <name>    # Switch cluster/environment
kubectl config view                  # Full kubeconfig (clusters, users, contexts)
kubectl api-resources                # List supported resource types
kubectl explain pod.spec             # Docs for YAML fields
```

### Local development (minikube, kind)

Use these when you do not have a cloud or on-prem cluster. Production clusters use the same `kubectl` commands; only how you reach **NodePort** / **LoadBalancer** URLs differs.

**Minikube**

```bash
minikube start                       # Single-node local cluster
minikube status
minikube stop
minikube delete
minikube service <svc>               # Open NodePort in browser (helper)
minikube service <svc> -n <ns>
minikube ip                          # Node IP for manual curl
minikube tunnel                      # Route LoadBalancer services locally (optional)
```

**kind (Kubernetes in Docker)**

```bash
kind create cluster                  # Default cluster name: kind
kind get clusters
kubectl cluster-info --context kind-kind
kind delete cluster
```

---

<h2 id="get-describe">Get, describe, and namespaces</h2>

**get** — short table (name, status, age). **describe** — full detail plus **Events** at the bottom (best first step when something fails).

```bash
kubectl get pods                     # Pods in default namespace
kubectl get pods -A                  # All namespaces (alias: --all-namespaces)
kubectl get pods -o wide             # Extra columns (IP, node)
kubectl get pods -w                  # Watch changes (Ctrl+C to stop)
kubectl get deploy,svc,pod           # Multiple resource types
kubectl get all                      # Common resources in namespace
kubectl get all -A                   # All namespaces

kubectl describe pod <name>          # Events, state, containers, volumes
kubectl describe deployment <name>   # Replicas, strategy, conditions
kubectl describe service <name>      # Selector, ports, endpoint slices
kubectl describe node <name>         # Node capacity and conditions

kubectl get endpointslices           # Backing pods for Services
kubectl get events                   # Recent cluster events
kubectl get events -n <ns> --sort-by='.lastTimestamp'
```

### Namespaces

Isolate resources; names like `deployment` can repeat in different namespaces.

```bash
kubectl get namespaces               # List namespaces (alias: kubectl get ns)
kubectl create namespace n1          # New namespace
kubectl get pods -n n1               # Resources in namespace n1
kubectl get pods --namespace=n1      # Same as -n
kubectl get deploy -A                # Deployments in all namespaces
kubectl config set-context --current --namespace=n1   # Default ns for kubectl

kubectl delete namespace n1          # Delete namespace and contents
kubectl get pods --all-namespaces    # Everything cluster-wide
```

---

<h2 id="pods">Pods</h2>

Smallest deployable unit; one or more containers sharing network/storage. For production apps, use a **Deployment** (or StatefulSet) instead of a standalone Pod — bare Pods are not recreated if the node fails.

```bash
kubectl run busy --image=busybox --restart=Never -it --rm -- sh   # One-off interactive pod
kubectl get pods                     # List pods
kubectl get pods --show-labels       # Include labels
kubectl delete pod <name>            # Delete pod (Deployment will recreate if managed)
kubectl delete pod <name> --force --grace-period=0   # Stuck terminating pod
```

### Pod YAML (minimal)

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: my-pod
  labels:
    app: web
spec:
  containers:
    - name: app
      image: nginx
      ports:
        - containerPort: 80
```

```bash
kubectl apply -f pod.yaml            # Create or update from file
kubectl delete -f pod.yaml           # Delete from file
```

---

<h2 id="deployments">Deployments, scale, and rollouts</h2>

Manages ReplicaSets; desired vs actual replica count (self-healing). You change **Deployments**; Kubernetes creates/updates **ReplicaSets** behind the scenes (one RS per rollout revision).

```bash
kubectl create deployment my-app --image=nginx --replicas=3   # Imperative create
kubectl get deployment               # List deployments (alias: deploy)
kubectl get deploy my-app            # One deployment
kubectl describe deployment my-app   # Replica status, events
kubectl get pods                   # Pods owned by deployment
kubectl get rs                       # ReplicaSets created by deployment
kubectl get replicaset               # Same as rs

kubectl delete deployment my-app       # Deployment and its pods
kubectl edit deployment my-app         # Open spec in editor (e.g. change replicas)
```

### Deployment YAML (minimal)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
  labels:
    app: web
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: app
          image: nginx
          ports:
            - containerPort: 80
```

```bash
kubectl apply -f deployment.yaml
kubectl delete -f deployment.yaml
```

### Scale and ReplicaSets

Scale the **Deployment**, not the ReplicaSet directly — otherwise the Deployment controller may revert your change.

```bash
kubectl scale deployment my-app --replicas=5    # Change desired count
kubectl scale deployment my-app --replicas=2    # Scale down
# If pods are deleted manually, Deployment recreates to match desired count

kubectl get rs                         # ReplicaSets
kubectl describe rs <rs-name>          # Pods owned by this RS
```

### Rollouts and image updates

**Rolling update** (Deployment default): new pods start and pass readiness before old ones terminate — zero-downtime when the app and probes are configured correctly.

```bash
kubectl rollout status deployment/my-app     # Wait until rollout complete
kubectl set image deployment/my-app app=nginx:1.27   # containerName=image:tag
kubectl rollout restart deployment/my-app    # Restart pods (same image)
kubectl rollout history deployment/my-app  # Revision history
kubectl rollout undo deployment/my-app     # Roll back to previous version
kubectl rollout undo deployment/my-app --to-revision=2

kubectl get pods -w                  # Watch pods during rollout (Ctrl+C)
```

---

<h2 id="services">Services and labels</h2>

Stable network endpoint for pods (selector-based).


| Type             | Access                                       |
| ---------------- | -------------------------------------------- |
| **ClusterIP**    | Internal only (default); cluster DNS name    |
| **NodePort**     | Static high port (30000–32767) on every node |
| **LoadBalancer** | External IP via cloud or metal LB controller |
| **ExternalName** | DNS CNAME to external host                   |


```bash
kubectl expose deployment my-app --type=ClusterIP --port=80
kubectl expose deployment my-app --type=NodePort --port=80
kubectl expose deployment my-app --type=LoadBalancer --port=80
kubectl get services
kubectl get svc
kubectl describe service my-app      # selector, ports, endpoint slices
kubectl delete service my-app

# NodePort access: http://<any-node-ip>:<nodePort>
# LoadBalancer: kubectl get svc until EXTERNAL-IP is assigned
```

### Service YAML (ClusterIP)

```yaml
apiVersion: v1
kind: Service
metadata:
  name: my-service
spec:
  type: ClusterIP
  selector:
    app: web
  ports:
    - port: 80          # Service port (what clients use)
      targetPort: 80    # Container port (must match containerPort)
      protocol: TCP
```

### Service YAML (NodePort)

```yaml
apiVersion: v1
kind: Service
metadata:
  name: my-service
spec:
  type: NodePort
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 80
      nodePort: 30080   # Optional; omit to auto-assign in 30000–32767
```

```bash
kubectl apply -f service.yaml
```

**Service discovery:** use the Service DNS name — `<name>` in the same namespace, or `<name>.<namespace>.svc.cluster.local`. Pods do not use `localhost` to reach other workloads.

### Labels and selectors

**Labels** are key/value tags on objects. **Selectors** filter or link objects — a Service selector must match pod labels, and a Deployment selector must match its pod template labels.

```bash
kubectl get pods --show-labels
kubectl get pods -l app=web            # Filter by label
kubectl get deploy --show-labels
kubectl label pod <name> env=prod      # Add label
kubectl label pod <name> env-          # Remove label (trailing -)
```

Deployments and Services match pods using `spec.selector` / `spec.template.metadata.labels`. **Annotations** (`metadata.annotations`) hold non-identifying metadata (build ID, contact) and are not used for selectors.

---

<h2 id="exec-logs">Exec, logs, and port-forward</h2>

**port-forward** tunnels a port on your laptop to a pod or Service — useful for local debugging when there is no Ingress, LB, or NodePort access.

```bash
kubectl exec -it <pod> -- bash         # Shell in pod (httpd, nginx, etc.)
kubectl exec -it <pod> -c <container> -- sh   # Multi-container pod
kubectl logs <pod>                     # Container logs (stdout/stderr)
kubectl logs <pod> -f                  # Follow logs
kubectl logs <pod> --previous         # Logs from crashed container
kubectl cp <pod>:/path/file ./local    # Copy from pod to laptop
kubectl cp ./local <pod>:/path/file    # Copy into pod
kubectl port-forward pod/<pod> 8080:80   # localhost:8080 → pod port 80
kubectl port-forward svc/<svc> 8080:80   # localhost:8080 → Service (load-balances across pods)
```

---

<h2 id="yaml-apply">YAML apply and delete</h2>

Every manifest has four top-level keys: **apiVersion**, **kind**, **metadata**, **spec**. Use **apply** to create or update idempotently; **create** only once; **replace** overwrites the whole object.

```bash
kubectl apply -f app.yaml            # Create or update (declarative, preferred)
kubectl apply -f .                   # All manifests in directory
kubectl delete -f app.yaml           # Delete resources in file
kubectl delete -f ./manifests/        # Delete everything in a directory
kubectl delete -f a.yaml -f b.yaml    # Multiple files

kubectl create -f pod.yaml             # Create only (fails if exists)
kubectl replace -f app.yaml            # Replace existing resource
kubectl diff -f app.yaml               # Show what would change
kubectl apply -f app.yaml --dry-run=client -o yaml   # Validate locally without applying
kubectl apply -f app.yaml --dry-run=server           # Server-side validation
kubectl kustomize ./overlay | kubectl apply -f -   # Kustomize output
```

**Common kinds:** `Pod`, `Deployment`, `ReplicaSet`, `Service`, `ConfigMap`, `Secret`, `PersistentVolume`, `PersistentVolumeClaim`, `Ingress`, `Namespace`, `Job`, `CronJob`.

---

<h2 id="configmaps-secrets">ConfigMaps and Secrets</h2>

**ConfigMap** — non-sensitive config (properties, URLs, feature flags). **Secret** — credentials and tokens (stored as base64 in etcd; use encryption at rest and RBAC in production — base64 is **not** encryption).

### ConfigMap

```bash
kubectl create configmap app-config --from-file=./config/
kubectl create configmap special-config --from-literal=key=value
kubectl get configmaps               # alias: cm
kubectl describe configmap app-config
kubectl get configmap app-config -o yaml
kubectl delete configmap app-config
```

### Secret

```bash
kubectl create secret generic db-pass --from-file=./username.txt --from-file=./password.txt
kubectl get secrets
kubectl describe secret db-pass
kubectl get secret db-pass -o json   # Values are base64-encoded
kubectl apply -f secret.yaml
kubectl delete secret db-pass
```

Mount in pods as **environment variables** (`configMapKeyRef` / `secretKeyRef`) or **volumes** (`configMap` / `secret` volume sources). Prefer Secrets for credentials; never commit real secret values to git.

---

<h2 id="storage">Storage, quotas, and limits</h2>

**PVC** (claim) — what a pod asks for. **PV** (volume) — actual storage bound to a claim. **StorageClass** — template for dynamic provisioning (cloud disk created on demand).

```bash
kubectl get pv                       # PersistentVolumes (cluster-scoped)
kubectl get pvc                      # Claims (namespace-scoped)
kubectl get storageclass             # Storage classes (alias: sc)
kubectl describe pod <name>          # Volume mounts and mount errors
kubectl describe pvc <name>          # Bound PV, capacity, access mode
kubectl apply -f pvc.yaml
kubectl delete -f workload.yaml      # Pod gone; PV/PVC often remain until deleted explicitly
```

### Resource quotas and limits

**ResourceQuota** — hard cap on total CPU/memory/object count **per namespace**. **LimitRange** — default or min/max **per pod or container** in that namespace.

```bash
kubectl get resourcequota -n <ns>    # alias: quota
kubectl describe resourcequota -n <ns>
kubectl get limitrange -n <ns>       # alias: limits
kubectl describe limitrange -n <ns>
kubectl apply -f resourcequota.yaml
kubectl apply -f limitrange.yaml
```

---

<h2 id="ingress">Ingress (overview)</h2>

Routes HTTP/HTTPS from outside the cluster to Services. Requires an **Ingress controller** (e.g. NGINX, Traefik, cloud LB).

```bash
kubectl get ingress                  # alias: ing
kubectl describe ingress <name>
kubectl apply -f ingress.yaml
kubectl delete ingress <name>
```

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-ingress
spec:
  ingressClassName: nginx
  rules:
    - host: app.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: my-service
                port:
                  number: 80
```

---

<h2 id="cleanup-and-system">Cleanup and System</h2>

**Deleting a namespace** removes almost everything inside it — fastest way to reset a dev environment. **PVCs and PVs** may survive depending on reclaim policy; check with `kubectl get pv` after namespace delete. Always confirm **context** before destructive commands (`kubectl config current-context`).

```bash
kubectl delete pod <name> -n <ns>
kubectl delete deployment <name> -n <ns>
kubectl delete -f app.yaml -n <ns>           # Delete resources defined in file
kubectl delete -f ./manifests/ -n <ns>       # Delete all manifests in directory

kubectl delete all --all -n <ns>             # Common types in namespace (deploy, svc, pod, rs, …)
kubectl delete deploy,svc,cm,secret,ing,pvc --all -n <ns>   # Explicit list of common types
kubectl delete namespace <ns>                  # Namespace and all namespaced objects (destructive)
```

### Failed, evicted, and completed pods

```bash
kubectl get pods -n <ns> --field-selector=status.phase=Failed
kubectl delete pods -n <ns> --field-selector=status.phase=Failed
kubectl delete pods -n <ns> --field-selector=status.phase=Succeeded   # Completed one-off pods
```

### Jobs and local cluster reset

```bash
kubectl delete job <name> -n <ns>
kubectl delete jobs --all -n <ns>

minikube delete                              # Remove local minikube cluster
kind delete cluster                          # Remove local kind cluster
```

### Full namespace reset — use with care

Wipes an entire environment on the cluster. Use only for dev/test namespaces you own.

```bash
kubectl config current-context               # Confirm cluster before delete
kubectl delete namespace dev-ns --wait       # --wait until fully gone
kubectl create namespace dev-ns              # Recreate empty namespace
```

**Note:** `delete all` does not remove **PersistentVolumes** (cluster-scoped), **StorageClasses**, or **ClusterRoles**. Orphaned PVCs/PVs may need manual cleanup — `kubectl get pv` and delete if status is `Released` and data is not needed.

---

<h2 id="common-errors">Common errors, mistakes and troubleshooting</h2>

| Error / symptom | Likely cause | What to do |
|-----------------|--------------|------------|
| **Unable to connect to the server** | Wrong context, cluster down, missing kubeconfig | `kubectl config current-context`; `kubectl cluster-info`; see [Cluster and kubectl](#cluster-kubectl) |
| **Unauthorized** / **Forbidden** (RBAC) | Expired credentials or insufficient role | `kubectl auth can-i create pods -n <ns>`; refresh cloud login or fix RoleBinding |
| **no matches for kind "X"** | Wrong apiVersion or CRD not installed | `kubectl api-resources`; `kubectl explain <kind>` |
| **Pending** (pod) | No schedulable node, taints, or PVC not bound | `kubectl describe pod`; `kubectl get nodes`; check requests/limits and storage |
| **ImagePullBackOff** / **ErrImagePull** | Wrong image/tag, private registry, no pull secret | `kubectl describe pod`; verify tag; create `docker-registry` secret |
| **CrashLoopBackOff** | App exits on start; bad config or missing deps | `kubectl logs`; `kubectl logs --previous`; fix env, CMD, or probes |
| **CreateContainerConfigError** | Missing ConfigMap, Secret, or volume mount | `kubectl describe pod`; create referenced CM/Secret or fix paths |
| **OOMKilled** | Memory limit too low | Raise `resources.limits.memory` in yaml; check app for leaks |
| **0/N nodes available: insufficient cpu/memory** | Cluster too small for pod requests | Add nodes or lower requests; `kubectl describe nodes` |
| **Service has no endpoints** | Selector does not match pod labels | `kubectl get endpointslices`; align Service `selector` with pod labels |
| **Connection refused** to Service | Wrong port or app binds `127.0.0.1` only | Match `targetPort` to `containerPort`; app must listen on `0.0.0.0` |
| **Could not resolve host** (in pod) | Wrong service name or namespace | Use `<svc>` in same ns, or `<svc>.<ns>.svc.cluster.local` — [Services](#services) |
| **502 / 504 from Ingress** | Backend not ready or wrong Service port | `kubectl describe ingress`; check endpoint slices and `readinessProbe` |
| **Terminating** (stuck pod) | Finalizers or volume detach delay | `kubectl get pod -o yaml` (finalizers); avoid `--force` unless you understand impact |
| **Forbidden: exceeded quota** | ResourceQuota in namespace | `kubectl describe resourcequota -n <ns>` — [Storage, quotas, and limits](#storage) |
| **PersistentVolumeClaim pending** | No matching PV or StorageClass | `kubectl get sc,pv,pvc`; set `storageClassName` or default SC |
| **Deleting pod recreates it** | Deployment/ReplicaSet owns the pod | Fix or delete the Deployment; deleting a pod alone is not a permanent remove |
| **Scaling ReplicaSet directly reverts** | Deployment controller owns desired count | `kubectl scale deployment` — [Deployments, scale, and rollouts](#deployments) |
| **Changes lost after pod restart** | Wrote to container filesystem, not PVC | Use PVC for data; rebuild image for app code changes |
| **`:latest` surprise** | Image tag moved on registry | Pin version tag or digest in Deployment yaml |
| **Context / wrong cluster** | Multiple kubeconfigs or wrong `KUBECONFIG` | `kubectl config get-contexts`; `kubectl config use-context <name>` |
| **NodePort works in minikube but not prod** | Different node IP / firewall rules | `minikube service` locally; use cloud LB or correct node IP in prod |
| **Confused kubectl vs control plane** | `kubectl` is the client only | Cluster runs on cloud/on-prem; see [Cluster, kubectl, and local development](#cluster-kubectl) |

---

<h2 id="quick-recipes">Quick Recipes</h2>

### Imperative: deployment + NodePort

```bash
kubectl get nodes
kubectl create deployment web --image=nginx --replicas=3
kubectl get pods -o wide
kubectl expose deployment web --type=NodePort --port=80
kubectl get svc
# Access: NodePort on any node IP, or minikube service web / cloud LB
kubectl delete deployment web
kubectl delete service web
```

### Declarative: apply manifests

```bash
kubectl apply -f deployment.yaml -f service.yaml
kubectl get deploy,pods,svc
kubectl diff -f deployment.yaml      # Before next change
kubectl delete -f deployment.yaml -f service.yaml
```

### Scale and rolling update

```bash
kubectl create deployment api --image=myregistry/api:1.0 --replicas=4
kubectl scale deployment api --replicas=10
kubectl set image deployment/api api=myregistry/api:2.0
kubectl rollout status deployment/api
kubectl rollout history deployment/api
kubectl rollout undo deployment/api
```

### Namespaces (same name, different isolation)

```bash
kubectl create namespace team-a
kubectl create namespace team-b
kubectl create deployment app --image=nginx -n team-a
kubectl create deployment app --image=httpd -n team-b
kubectl get deploy -A
```

### Layered stack (app + backend + secrets)

```bash
kubectl apply -f namespace.yaml
kubectl apply -f configmap.yaml -f secret.yaml
kubectl apply -f backend.yaml -f backend-service.yaml
kubectl apply -f frontend.yaml -f frontend-service.yaml
kubectl get pods,svc -n <ns>
kubectl delete -f ./manifests/ -n <ns>   # Or delete namespace
```

---

<h2 id="tips">Tips</h2>

- **Imperative vs declarative:** `create`/`expose` for one-off tries; `apply -f` for anything you will run again or version-control.
- **Namespaces:** use `-n <ns>` on almost every command when not using `default`.
- **Short names:** `po`, `deploy`, `svc`, `ns`, `rs`, `cm`, `ing`, `pvc`.
- **Self-healing:** fix the Deployment or manifest — deleting a pod only recreates it if a controller owns it.
- **Scale the Deployment**, not the ReplicaSet directly — otherwise the controller may revert your change.
- **Images:** pin tags in production; set `imagePullPolicy: IfNotPresent` or `Always` deliberately; use registry pull secrets for private repos.
- **Probes:** `livenessProbe` restarts unhealthy containers; `readinessProbe` controls when Service sends traffic — both belong in yaml for production apps.
- **Service DNS:** `<service>` in the same namespace, or `<service>.<namespace>.svc.cluster.local` across namespaces.
- **Ports:** `containerPort` (pod), `targetPort` (Service → pod), `port` (Service client), `nodePort` (NodePort on every node) — mismatches cause “connection refused.”
- **`describe` before `delete`:** Events at the bottom of `kubectl describe pod` explain most scheduling and pull failures.
- **`kubectl logs --previous`:** essential for CrashLoopBackOff — shows logs from the last crashed container instance.
- **`kubectl diff -f`:** preview manifest changes before `apply` in shared environments.
- **`kubectl explain`:** built-in field docs — e.g. `kubectl explain deployment.spec.template.spec.containers`.
- **Before namespace delete:** confirm context and namespace name — `kubectl config current-context` and `-n` / `delete namespace` target; see [Cleanup and System](#cleanup-and-system).
- **Minikube / kind:** same `kubectl` as production; only how you reach NodePort or LoadBalancer URLs differs locally.
- **Resource requests/limits:** requests affect scheduling; limits cap CPU/memory — omitting them can starve nodes or cause OOMKilled.
- **ConfigMaps vs Secrets:** both mount as files or env vars; Secrets are base64-encoded in etcd — still restrict RBAC and encrypt at rest in prod.
- **PVC for state:** databases and uploads need PersistentVolumeClaims — pod restarts alone do not preserve container-layer writes.
- **Ingress needs a controller:** installing an Ingress resource alone does nothing until an Ingress controller (nginx, traefik, etc.) runs in the cluster.
- **Labels and selectors:** Deployment, Service, and NetworkPolicy all depend on consistent labels — use `app: my-app` consistently.
- **Avoid `--force` on stuck pods** unless you understand finalizers and volume detach — fix the root cause first.
- **Debug order:** `describe` → `events` → `logs` → `get pod -o yaml` → see [Common errors, mistakes and troubleshooting](#common-errors) table.
- **Debug networking:** `kubectl run netshoot --image=nicolaka/netshoot --restart=Never -it --rm -- sh` then `nslookup` / `curl` from inside the cluster.

---

<h2 id="alternatives-competitors">Alternatives and competitors</h2>

Kubernetes is the dominant orchestrator; other tools solve overlapping problems with different trade-offs.


| Tool | What it is | vs Kubernetes |
|------|------------|---------------|
| **Docker Swarm** | Docker’s built-in orchestration | Simpler setup, fewer concepts; less ecosystem and fewer large-scale production adopters than K8s |
| **Nomad** | HashiCorp orchestrator | Runs containers and non-container workloads; simpler than K8s for small teams |
| **Amazon ECS / Fargate** | AWS-native container service | Deep AWS integration; less portable than Kubernetes across clouds |
| **OpenShift** | Red Hat Kubernetes distribution | Same core API as K8s plus opinionated security, builds, and UI for enterprises |
| **Rancher / k3s** | K8s distribution and management | k3s is lightweight K8s for edge/CI; Rancher manages multiple clusters |
| **Docker Compose** | Multi-container on one host | Great for dev and small deploys; not a cluster orchestrator — pairs with K8s (build locally, deploy to cluster) |
| **Podman** | Daemonless container engine | Builds/runs OCI images on a host; K8s runs those same images at scale on many nodes |
| **Mesos / Marathon** | Older cluster manager | Largely superseded by Kubernetes in new projects |

**In practice:** build images with Docker or Podman, run locally with Compose or `docker run`, orchestrate at scale with Kubernetes (or Swarm/Nomad if team size and complexity are small). The **OCI image format** is shared across all of them.
