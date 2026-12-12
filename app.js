// ==========================================
// Anis Ahmed — DevOps Portfolio Interactive Engine
// ==========================================

// Unified Single-rAF Scroll & Geometry Hub (Zero Layout Thrashing)
const UnifiedScrollHub = (() => {
  const scrollTasks = [];
  const resizeTasks = [];
  const metrics = {
    scrollY: 0,
    innerW: window.innerWidth,
    innerH: window.innerHeight,
    maxScroll: 1
  };
  let rafScheduled = false;
  let lastWidth = window.innerWidth;

  function updateDimensions() {
    metrics.innerW = window.innerWidth;
    metrics.innerH = window.innerHeight;
    const scrollH = Math.max(
      document.body ? document.body.scrollHeight : 0,
      document.documentElement ? document.documentElement.scrollHeight : 0
    );
    metrics.maxScroll = Math.max(1, scrollH - metrics.innerH);
  }

  function flushFrame() {
    rafScheduled = false;
    metrics.scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    for (let i = 0; i < scrollTasks.length; i++) {
      scrollTasks[i](metrics);
    }
  }

  window.addEventListener('scroll', () => {
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(flushFrame);
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    const newWidth = window.innerWidth;
    if (newWidth === lastWidth) return;
    lastWidth = newWidth;
    updateDimensions();
    metrics.scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    for (let i = 0; i < resizeTasks.length; i++) {
      resizeTasks[i](metrics);
    }
    flushFrame();
  });

  window.addEventListener('load', () => {
    updateDimensions();
    for (let i = 0; i < resizeTasks.length; i++) {
      resizeTasks[i](metrics);
    }
    flushFrame();
  });

  return {
    register(scrollFn, resizeFn) {
      if (typeof scrollFn === 'function') scrollTasks.push(scrollFn);
      if (typeof resizeFn === 'function') resizeTasks.push(resizeFn);
    },
    refresh: updateDimensions,
    getMetrics() {
      return metrics;
    }
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  UnifiedScrollHub.refresh();
  initIntroSplash();
  initScrollObserver();
  initMasterUnifiedNavigator();
  initVelocityMarquee();
  initCardSpotlight();
  initAllAppleHorizontalStages();
  initBackToTopRing();
  initPipelineConsole();
  initMacTerminal();
  initVisitorAnalytics();
});

// ==========================================
// 0. CINEMATIC INTRO SPLASH DISSOLVE
// ==========================================
function initIntroSplash() {
  /* Prevent running multiple times across script tags or re-entry */
  if (window.__introSplashRan) return;
  window.__introSplashRan = true;

  var overlay = document.getElementById('introOverlay');
  if (!overlay) return;

  var badge = overlay.querySelector('.intro-badge');
  var infinityWrap = overlay.querySelector('.intro-infinity-wrap');
  var orangePath = document.getElementById('infinityOrangePath');
  var glossPath = document.getElementById('infinityGlossPath');
  var wrap = document.getElementById('introQuoteWrap');
  var author = overlay.querySelector('.intro-author');

  /* hide everything initially */
  [badge, wrap, author].forEach(function (el) {
    if (el) { el.style.opacity = '0'; el.style.transition = 'none'; }
  });

  if (wrap) wrap.innerHTML = '';

  /* Measure & arm the synchronized SVG infinity paths */
  var infLength = 520;
  [orangePath, glossPath].forEach(function (p) {
    if (p && typeof p.getTotalLength === 'function') {
      try {
        infLength = p.getTotalLength();
      } catch (e) { }
      p.style.transition = 'none';
      p.style.strokeDasharray = infLength + ' ' + infLength;
      p.style.strokeDashoffset = String(infLength);
    }
  });
  if (infinityWrap) {
    infinityWrap.style.opacity = '0';
    infinityWrap.classList.remove('infinity-glow');
  }

  /* 2 Distinct Lines: Eliminates any chance of word-splitting */
  var lines = [
    '\u201cAutomate everything.',
    'Break nothing.\u201d'
  ];

  /* smooth gradient across both lines */
  var totalChars = lines[0].length + lines[1].length;
  function charColor(idx) {
    var t = idx / Math.max(1, totalChars - 1);
    var r, g, b;
    if (t < 0.5) {
      var s = t / 0.5;
      r = Math.round(0x54 + (0xa7 - 0x54) * s);
      g = Math.round(0xc8 + (0x8b - 0xc8) * s);
      b = Math.round(0xff + (0xfa - 0xff) * s);
    } else {
      var s = (t - 0.5) / 0.5;
      r = Math.round(0xa7 + (0x57 - 0xa7) * s);
      g = Math.round(0x8b + (0xe6 - 0x8b) * s);
      b = Math.round(0xfa + (0xa5 - 0xfa) * s);
    }
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  var box = document.createElement('div');
  box.style.cssText = [
    'display:flex',
    'flex-direction:column',
    'align-items:center',
    'justify-content:center',
    'padding:0 14px',
    'font-size:clamp(1.4rem, 4.2vw, 3.2rem)',
    'font-weight:850',
    'letter-spacing:-1px',
    'line-height:1.25',
    'text-align:center'
  ].join(';');

  var letters = [];
  var globalIdx = 0;

  lines.forEach(function (lineText) {
    var row = document.createElement('div');
    row.style.cssText = 'display:block;white-space:nowrap;margin:2px 0;';

    for (var ci = 0; ci < lineText.length; ci++) {
      var ch = lineText[ci];
      var col = charColor(globalIdx++);
      var span = document.createElement('span');
      span.textContent = ch === ' ' ? '\u00a0' : ch;

      /* Scatter distance scaled safely for mobile & desktop */
      var angle = Math.random() * Math.PI * 2;
      var dist = Math.min(window.innerWidth || 400, 500) * (0.6 + Math.random() * 0.6);
      var dx = (Math.cos(angle) * dist).toFixed(0);
      var dy = (Math.sin(angle) * dist).toFixed(0);

      span.style.cssText = [
        'display:inline-block',
        'color:' + col,
        'text-shadow:0 0 16px ' + col,
        'opacity:0',
        'transform:translate(' + dx + 'px,' + dy + 'px) scale(0.2)',
        'transition:none',
        'will-change:transform,opacity'
      ].join(';');

      row.appendChild(span);
      letters.push(span);
    }

    box.appendChild(row);
  });

  if (wrap) {
    wrap.style.opacity = '1';
    wrap.appendChild(box);
  }

  /* Synchronized Timing: Infinity completes building at exact ASSEMBLE_END */
  var BADGE_DELAY = 50;
  var FLY_START = 150;
  var STAGGER = 22;
  var FLY_DUR = 600;
  var ASSEMBLE_END = FLY_START + (letters.length - 1) * STAGGER + FLY_DUR;
  var DRAW_DUR = ASSEMBLE_END - FLY_START;
  var HOLD = 1400;
  var DISMISS = ASSEMBLE_END + HOLD;

  requestAnimationFrame(function () {
    if (badge) {
      setTimeout(function () {
        badge.style.transition = 'opacity 0.5s ease';
        badge.style.opacity = '1';
      }, BADGE_DELAY);
    }

    /* Begin drawing Glowing Orange Glossy Infinity right when the words begin assembling */
    setTimeout(function () {
      if (infinityWrap) {
        infinityWrap.style.opacity = '1';
      }
      [orangePath, glossPath].forEach(function (p) {
        if (p) {
          p.getBoundingClientRect(); /* flush initial dashoffset cleanly */
          p.style.transition = 'stroke-dashoffset ' + DRAW_DUR + 'ms cubic-bezier(0.22, 1, 0.36, 1)';
          p.style.strokeDashoffset = '0';
        }
      });
    }, FLY_START);

    letters.forEach(function (span, i) {
      setTimeout(function () {
        span.style.transition =
          'transform ' + FLY_DUR + 'ms cubic-bezier(0.16,1,0.3,1),' +
          'opacity 380ms ease';
        span.style.transform = 'translate(0,0) scale(1)';
        span.style.opacity = '1';
      }, FLY_START + i * STAGGER);
    });

    if (author) {
      setTimeout(function () {
        author.style.transition = 'opacity 0.5s ease';
        author.style.opacity = '1';
      }, ASSEMBLE_END - 200);
    }

    /* Synchronized Finale Glow when both Infinity and Quote finish building together */
    setTimeout(function () {
      box.style.transition = 'filter 0.5s ease';
      box.style.filter = 'drop-shadow(0 0 24px rgba(84,200,255,0.5))';
      if (infinityWrap) {
        infinityWrap.classList.add('infinity-glow');
      }
    }, ASSEMBLE_END);

    setTimeout(function () {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
      overlay.classList.add('fade-out');
      setTimeout(function () { overlay.remove(); }, 650);
    }, DISMISS);
  });
}

function initScrollObserver() {
  const revealEls = Array.from(document.querySelectorAll('.section-reveal, .card-reveal, .scroll-reveal')).filter((el) => {
    // Horizontal sticky stage engines control transform/opacity of cards inside .apple-stage-viewport
    if (el.closest('.apple-stage-viewport')) return false;
    return true;
  });
  if (!revealEls.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');
        observer.unobserve(el);
        if (el.classList.contains('card-reveal')) {
          const delayStyle = parseFloat(getComputedStyle(el).transitionDelay) || 0;
          setTimeout(() => {
            el.classList.add('reveal-done');
          }, Math.round(delayStyle * 1000) + 560);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -24px 0px'
    });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible', 'reveal-done'));
  }
}

// ==========================================
// 2. ACTIVE NAVBAR SCROLL TRACKER
// ==========================================
// ==========================================
// 3. INTERACTIVE CI/CD PIPELINE CONSOLE
// ==========================================
function initPipelineConsole() {
  const steps = document.querySelectorAll('.pipeline-step');
  const title = document.getElementById('consoleTitle');
  const output = document.getElementById('consoleOutput');
  const exitCode = document.getElementById('consoleExitCode');
  const runBtn = document.getElementById('runPipelineBtn');
  const rerunBtn = document.getElementById('retriggerConsoleBtn');
  const progress = document.getElementById('pipelineProgress');

  let simulationTimer = null;
  let isSimulating = false;

  const logs = {
    1: {
      title: 'Stage 1: Gitleaks Pre-Commit Secret Scanner',
      log: `[INFO] gitleaks protect --verbose --redact --staged
[INFO] Scanning staged commits against 140+ credential entropy patterns...
[INFO] Checked 24 files & 3,210 lines of code.
[INFO] Private RSA Keys: 0 DETECTED | Cloud API Tokens: 0 DETECTED
[SUCCESS] Secret audit passed. Clean commit approved for CI pipeline.`
    },
    2: {
      title: 'Stage 2: SonarQube SAST & Snyk Dependency Scan',
      log: `[INFO] sonar-scanner -Dsonar.projectKey=devops-platform
[INFO] SonarQube Quality Gate: PASSED (Bugs: 0, Vulns: 0, Code Smells: 0)
[INFO] snyk test --severity-threshold=high
[INFO] Tested 348 dependencies: 0 vulnerable paths found
[SUCCESS] Static analysis and software composition analysis cleared.`
    },
    3: {
      title: 'Stage 3: Docker Multi-Stage Build & Trivy Image Audit',
      log: `[INFO] docker build -t ghcr.io/anisahmed/portfolio:v2.5.0 .
[INFO] Multi-stage build completed: Unprivileged user (UID 101)
[INFO] trivy image --severity HIGH,CRITICAL ghcr.io/anisahmed/portfolio:v2.5.0
[INFO] Scanned OS packages & binaries: 0 Vulnerabilities Detected
[SUCCESS] Pushed signed image digest sha256:8fa2b4 to container registry.`
    },
    4: {
      title: 'Stage 4: Checkov & Open Policy Agent (OPA) IaC Validation',
      log: `[INFO] checkov -d ./terraform --framework terraform
[INFO] Passed checks: 42, Failed: 0, Skipped: 0
[INFO] conftest test --policy ./policy/ terraform.tfplan.json
[INFO] OPA Rego Evaluation: rule 'restrict_public_ssh' - ALLOWED
[SUCCESS] Terraform configuration meets CIS Level 1 compliance.`
    },
    5: {
      title: 'Stage 5: Production Deployment Approval Gate',
      log: `[INFO] Change advisory request #CR-9481 generated for production promotion
[INFO] Webhook sent to Slack #devops-change-advisory with plan summary
[INFO] Digital authorization received from Lead DevOps Engineer (Anis Ahmed)
[INFO] Target Clusters: AWS EKS (ap-south-1) & Azure AKS (Central India)
[SUCCESS] Change approved. Promoting to production GitOps rollout.`
    },
    6: {
      title: 'Stage 6: ArgoCD GitOps Reconciliation & Canary Rollout',
      log: `[INFO] argocd app sync multi-cloud-portfolio --prune
[INFO] Git revision 'main' synchronized across multi-cloud clusters
[INFO] Shifted canary traffic: 10% -> 50% -> 100%
[INFO] Prometheus health probe check: HTTP 200 OK (P99: 14ms)
[SUCCESS] Zero-downtime release completed successfully on https://anisahmed.in`
    }
  };

  function selectStage(stepNum, isRunning) {
    steps.forEach((s) => {
      s.classList.remove('active');
      if (s.getAttribute('data-step') === String(stepNum)) {
        s.classList.add('active');
      }
    });

    if (logs[stepNum] && title && output) {
      title.innerText = logs[stepNum].title;
      output.innerText = logs[stepNum].log;
    }

    if (exitCode) {
      if (isRunning) {
        exitCode.style.color = 'var(--amber)';
        exitCode.innerText = `[STAGE ${stepNum}/6: RUNNING...]`;
      } else {
        exitCode.style.color = 'var(--emerald)';
        exitCode.innerText = '[EXIT CODE: 0]';
      }
    }

    if (progress) {
      progress.style.width = `${(stepNum / 6) * 100}%`;
    }
  }

  function stopSimulation() {
    if (simulationTimer) {
      clearInterval(simulationTimer);
      simulationTimer = null;
    }
    isSimulating = false;
    if (runBtn) {
      runBtn.classList.remove('running');
      runBtn.classList.remove('completed');
      const icon = runBtn.querySelector('.run-btn-icon');
      const text = runBtn.querySelector('.run-btn-text');
      if (icon) icon.innerText = '▶';
      if (text) text.innerText = 'Simulate CI/CD Flow';
    }
  }

  function startSimulation() {
    stopSimulation();
    isSimulating = true;

    let currentStep = 1;
    selectStage(currentStep, true);

    if (runBtn) {
      runBtn.classList.add('running');
      const icon = runBtn.querySelector('.run-btn-icon');
      const text = runBtn.querySelector('.run-btn-text');
      if (icon) icon.innerText = '⟳';
      if (text) text.innerText = 'Simulating... (1/6)';
    }

    simulationTimer = setInterval(() => {
      currentStep++;
      if (currentStep <= 6) {
        selectStage(currentStep, true);
        if (runBtn) {
          const text = runBtn.querySelector('.run-btn-text');
          if (text) text.innerText = `Simulating... (${currentStep}/6)`;
        }
      } else {
        clearInterval(simulationTimer);
        simulationTimer = null;
        isSimulating = false;

        selectStage(6, false);
        if (exitCode) {
          exitCode.style.color = 'var(--emerald)';
          exitCode.innerText = '[DEPLOYED: ALL CHECKS PASSED]';
        }

        if (runBtn) {
          runBtn.classList.remove('running');
          runBtn.classList.add('completed');
          const icon = runBtn.querySelector('.run-btn-icon');
          const text = runBtn.querySelector('.run-btn-text');
          if (icon) icon.innerText = '✔';
          if (text) text.innerText = 'Pipeline Complete!';
        }

        setTimeout(() => {
          if (!isSimulating && runBtn) {
            runBtn.classList.remove('completed');
            const icon = runBtn.querySelector('.run-btn-icon');
            const text = runBtn.querySelector('.run-btn-text');
            if (icon) icon.innerText = '▶';
            if (text) text.innerText = 'Simulate CI/CD Flow';
          }
        }, 3000);
      }
    }, 1100);
  }

  steps.forEach((step) => {
    step.addEventListener('click', () => {
      stopSimulation();
      const stepNum = step.getAttribute('data-step');
      selectStage(stepNum, false);
    });
  });

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      startSimulation();
    });
  }

  if (rerunBtn) {
    rerunBtn.addEventListener('click', () => {
      startSimulation();
    });
  }
}

// ==========================================
// 4. LIVE INTERACTIVE MAC-STYLE LINUX TERMINAL & AI ASSISTANT
// ==========================================
function initMacTerminal() {
  const terminal = document.querySelector('.terminal-card');
  const terminalBody = document.getElementById('terminalOutputBody');
  const input = document.getElementById('liveTerminalInput');
  const chips = document.querySelectorAll('.terminal-chip');

  if (!terminal || !input) return;

  const cmdHistory = [];
  let historyIdx = -1;
  let currentDir = '/home/anisahmed';

  // Virtual Filesystem for Linux commands (cat, ls, etc.)
  const virtualFS = {
    'mission.txt': `“Automate everything. Break nothing.”
Enforce DevSecOps · Scale with resilience.`,

    'experience.txt': `<span style="color:var(--blue); font-weight:700;">ANIS AHMED — SENIOR DEVOPS ENGINEER</span>
• Tenure:          5.5 Years (July 2021 — Present)
• Specialization:  Multi-Cloud (GCP, AWS & Azure), Platform Engineering
• Location:        Delhi, India (Open to Remote Global)
• Core Focus:      Kubernetes, Terraform, CI/CD Automation (70% Effort Reduction),
                   DevSecOps (SAST/DAST/SCA), AIOps & GenAI/RAG, Site Reliability Engineering (SRE)`,

    'skills.txt': `<span style="color:var(--blue); font-weight:700;">TECHNICAL SKILLS INVENTORY:</span>
• <span style="color:var(--emerald);">Cloud Platforms:</span>  Google Cloud Platform (GCP), AWS, Microsoft Azure
• <span style="color:var(--emerald);">GCP Services:</span>     Compute Engine, GKE, Cloud Storage, Cloud SQL, IAM, VPC, Cloud Monitoring, Cloud Logging
• <span style="color:var(--emerald);">AWS Services:</span>     EC2, S3, IAM, VPC, RDS, CloudWatch, EKS
• <span style="color:var(--emerald);">Azure Services:</span>   Virtual Machines, AKS, Blob Storage, Azure Virtual Networks, Entra ID
• <span style="color:var(--emerald);">Containers:</span>       Docker, Kubernetes, Helm, GKE, EKS, AKS
• <span style="color:var(--emerald);">IaC:</span>              Terraform, CloudFormation
• <span style="color:var(--emerald);">CI/CD:</span>            Jenkins, GitLab CI/CD, GitHub Actions, Azure DevOps
• <span style="color:var(--emerald);">DevSecOps:</span>        SAST, DAST, SCA, SonarQube, Snyk, Trivy, Gitleaks
• <span style="color:var(--emerald);">AI & AIOps:</span>        GenAI, RAG, Prompt Engineering, GCP AIOps anomaly detection
• <span style="color:var(--emerald);">Scripting:</span>         Python, Bash, Shell, Go
• <span style="color:var(--emerald);">Monitoring:</span>        Prometheus, Grafana, ELK Stack, CloudWatch, GCP Cloud Monitoring
• <span style="color:var(--emerald);">Networking:</span>        VPC, DNS, Load Balancing, Firewalls, VPN, TCP/IP`,

    'achievements.txt': `<span style="color:var(--emerald); font-weight:700;">KEY PRODUCTION ACHIEVEMENTS — ANIS AHMED:</span>
• <span style="color:var(--blue);">CI/CD Optimization:</span>  Reduced manual deployment efforts by <strong style="color:#ffffff;">70%</strong> across pipelines.
• <span style="color:var(--blue);">Shift-Left Security:</span>  Integrated SAST, DAST, and SCA scanning into delivery gates.
• <span style="color:var(--blue);">Generative AI & RAG:</span>  Explored RAG & LLM solutions for operational knowledge & troubleshooting.
• <span style="color:var(--blue);">Cloud Scalability:</span>   Managed resilient, high-availability GCP, AWS & Azure infrastructure.
• <span style="color:var(--blue);">IaC Reproducibility:</span>  Engineered reusable Terraform configurations and Ansible playbooks.`,

    'devsecops.json': `{
  "sast": "SonarQube (Static Application Security Testing — Code Quality Gate)",
  "dast": "Dynamic Application Security Testing (Runtime API & Endpoint audit)",
  "sca": "Snyk (Software Composition Analysis for vulnerable dependencies)",
  "secrets": "Gitleaks (Entropy credential detection & pre-commit blocking)",
  "container": "Trivy (Container Image CVE & SBOM auditor)",
  "iac_policy": ["Checkov (CIS benchmarks)", "Open Policy Agent (Rego rules)"],
  "aiops": "GCP Cloud Monitoring & Anomaly Detection"
}`,

    'contact.txt': `<span style="color:var(--blue); font-weight:700;">DIRECT CONTACT CHANNELS:</span>
• Email:    <a href="mailto:contact@anisahmed.in" style="color:var(--blue); text-decoration:underline;">contact@anisahmed.in</a>
• GitHub:   <a href="https://github.com/anisahmed01" target="_blank" style="color:var(--blue); text-decoration:underline;">github.com/anisahmed01</a>
• Website:  https://anisahmed.in`,

    'projects.txt': `<span style="color:var(--blue); font-weight:700;">FLAGSHIP MULTI-CLOUD PROJECTS:</span>
01. Multi-Cloud Kubernetes Delivery Engine (GKE + EKS + ArgoCD)
02. Automated Shift-Left DevSecOps Pipeline (SonarQube + Snyk + Trivy)
03. Event-Driven Auto-Remediation & SRE Framework (Python + CloudWatch)
04. Modular Multi-Cloud Terraform Framework with OPA Policy as Code
05. Enterprise Observability & Centralized Logging Stack (Prometheus + Grafana + ELK)`
  };

  // Structured commands and simulated Linux CLI
  const commands = {
    help: () => `
<span style="color:var(--blue); font-weight:700;">AVAILABLE TERMINAL COMMANDS & AI QUERIES:</span>

<span style="color:var(--purple); font-weight:700;">[LINUX UTILITIES]</span>
  <span style="color:var(--emerald);">ls</span> | <span style="color:var(--emerald);">ls -la</span>                   List files in current directory
  <span style="color:var(--emerald);">pwd</span>                          Print current working directory
  <span style="color:var(--emerald);">cd &lt;dir&gt;</span>                     Change working directory
  <span style="color:var(--emerald);">cat &lt;file&gt;</span>                   Display file contents (e.g. <code>cat mission.txt</code>)
  <span style="color:var(--emerald);">whoami</span>                       Print current authenticated user
  <span style="color:var(--emerald);">uptime</span>                       Show system uptime and load average
  <span style="color:var(--emerald);">date</span>                         Show current system time
  <span style="color:var(--emerald);">echo &lt;text&gt;</span>                  Print text to console
  <span style="color:var(--emerald);">ping &lt;host&gt;</span>                  Simulate ICMP network ping
  <span style="color:var(--emerald);">curl &lt;url&gt;</span>                   Simulate HTTP GET request
  <span style="color:var(--emerald);">clear</span>                        Clear terminal output

<span style="color:var(--purple); font-weight:700;">[DEVOPS & CLOUD TOOLS]</span>
  <span style="color:var(--emerald);">gcloud container clusters list</span> List GCP GKE clusters
  <span style="color:var(--emerald);">kubectl get nodes</span>            List Kubernetes worker nodes
  <span style="color:var(--emerald);">kubectl get pods</span>             List active container pods
  <span style="color:var(--emerald);">helm list</span>                    List deployed Helm releases
  <span style="color:var(--emerald);">terraform state list</span>          Show managed multi-cloud resources
  <span style="color:var(--emerald);">deploy --env prod</span>            Simulate live zero-downtime canary rollout

<span style="color:var(--purple); font-weight:700;">[AI CHATBOT QUERIES]</span>
  Type keywords or natural questions like:
  <code>experience</code>, <code>skills</code>, <code>projects</code>, <code>email</code>, <code>github</code>, <code>certifications</code>, <code>about</code>
`,

    'gcloud container clusters list': () => `
NAME                      LOCATION       MASTER_VERSION  STATUS   NUM_NODES
gke-prod-cluster-asia-s1  asia-south1-a  1.30.2-gke.1    RUNNING  6
gke-rag-aiops-cluster     asia-south1-b  1.30.2-gke.1    RUNNING  4
`,

    'kubectl get nodes': () => `
NAME                             STATUS   ROLES           CLUSTER     VERSION
gke-asia-south1-worker-01        Ready    node,worker     GCP-GKE     v1.30.2
eks-ap-south-1a-worker-01        Ready    node,worker     AWS-EKS     v1.30.2
aks-centralindia-worker-01       Ready    node,worker     Azure-AKS   v1.30.2
`,

    'kubectl get nodes -o wide': () => `
NAME                             STATUS   ROLES           CLUSTER     VERSION   OS-IMAGE
gke-asia-south1-worker-01        Ready    node,worker     GCP-GKE     v1.30.2   Container-Optimized OS
eks-ap-south-1a-worker-01        Ready    node,worker     AWS-EKS     v1.30.2   Amazon Linux 2023
aks-centralindia-worker-01       Ready    node,worker     Azure-AKS   v1.30.2   Ubuntu 22.04 LTS
`,

    'kubectl get pods': () => `
NAMESPACE     NAME                                   READY   STATUS    RESTARTS   AGE
production    portfolio-frontend-6b87d89bf5-2zpq7   1/1     Running   0          5d
production    argocd-server-7965448f7f-k9p6q         1/1     Running   0          42d
security      sast-dast-orchestrator-8bc9d-1vqp4     1/1     Running   0          12d
monitoring    prometheus-k8s-0                       2/2     Running   0          42d
`,

    'helm list': () => `
NAME              NAMESPACE     REVISION  STATUS    CHART                    APP VERSION
argo-cd           argocd        3         deployed  argo-cd-6.7.18           v2.11.0
cert-manager      cert-manager  1         deployed  cert-manager-v1.14.4     v1.14.4
ingress-nginx     ingress-nginx 4         deployed  ingress-nginx-4.10.0     1.10.0
kube-prometheus   monitoring    2         deployed  kube-prometheus-58.2.2   v0.73.2
trivy-scanner     security      1         deployed  trivy-operator-0.18.2    0.50.0
`,

    'terraform state list': () => `
google_compute_network.gcp_vpc
google_container_cluster.primary_gke
module.multi_cloud_vpc.aws_vpc.this[0]
module.eks.aws_eks_cluster.this[0]
azurerm_resource_group.rg_platform
azurerm_kubernetes_cluster.aks_cluster
aws_s3_bucket.terraform_remote_state
aws_dynamodb_table.terraform_state_locks
`,

    whoami: () => `anis-ahmed &mdash; Senior DevOps Engineer (5.5 yrs exp)`,

    pwd: () => `${currentDir}`,

    uptime: () => ` ${new Date().toTimeString().split(' ')[0]} up 142 days, 2 users, load average: 0.08, 0.04, 0.01`,

    date: () => `${new Date().toString()}`,

    'uname -a': () => `Linux cloud-control 6.6.0-devops-platform #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux`,
    uname: () => `Linux`,

    deploy: () => commands['deploy --env prod'](),

    'deploy --env prod': () => {
      setTimeout(() => {
        const lines = [
          '⚡ [INIT] Connecting to multi-cloud GCP GKE, AWS EKS & Azure AKS production clusters...',
          '🔍 [DEVSECOPS] SAST, DAST, SCA (SonarQube, Snyk, Trivy): PASSED (0 CVEs)',
          '📜 [OPA] Evaluated Terraform & K8s plan against CIS benchmark rules: APPROVED',
          '👤 [SIGN-OFF] Production Approval Gate authorized by Senior DevOps Engineer (Anis Ahmed)',
          '🔄 [GITOPS] ArgoCD syncing canary release across availability zones...',
          '✅ [READY] Health probes 200 OK. Zero-downtime release active on anisahmed.in!',
        ];

        let i = 0;
        const interval = setInterval(() => {
          if (i < lines.length) {
            appendTerminalOutput(`<span style="color:var(--emerald);">${lines[i]}</span>`);
            i++;
          } else {
            clearInterval(interval);
          }
        }, 350);
      }, 100);
      return `<span style="color:var(--amber);">🚀 Initiating multi-cloud (GCP, AWS & Azure) DevSecOps production rollout...</span>`;
    },

    clear: () => {
      const history = document.getElementById('terminalHistory');
      if (history) history.innerHTML = '';
      return '';
    }
  };

  function appendTerminalOutput(htmlContent) {
    const history = document.getElementById('terminalHistory');
    if (!history) return;
    const entry = document.createElement('div');
    entry.style.margin = '4px 0 12px';
    entry.style.color = '#d2dcf6';
    entry.style.lineHeight = '1.6';
    entry.style.whiteSpace = 'pre-wrap';
    entry.innerHTML = htmlContent;
    history.appendChild(entry);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  // Conversational AI Intent Matcher
  function matchAIQuery(query) {
    const q = query.toLowerCase().trim();

    // Experience queries
    if (/\b(exp|experience|tenure|years|how long|background|work history)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis Ahmed brings <strong style="color:#ffffff;">5.5 years of experience</strong> as a Senior DevOps Engineer, specializing in multi-cloud architecture across Google Cloud Platform (GCP), AWS, and Microsoft Azure. He is experienced in Kubernetes (GKE, EKS, AKS), Terraform, CI/CD automation (reducing deployment effort by 70%), DevSecOps (SAST/DAST/SCA), and AIOps operational intelligence.`;
    }

    // Skills queries
    if (/\b(skill|skills|tech|technologies|stack|tools|what do you know|capabilities)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis's technical core includes:
• <strong style="color:var(--blue);">Cloud:</strong> Google Cloud Platform (GCP), AWS & Microsoft Azure
• <strong style="color:var(--blue);">Containers:</strong> Kubernetes (GKE, EKS, AKS), Docker, Helm
• <strong style="color:var(--blue);">IaC:</strong> Terraform, CloudFormation, Ansible
• <strong style="color:var(--blue);">CI/CD:</strong> Jenkins, GitLab CI/CD, GitHub Actions, Azure DevOps
• <strong style="color:var(--blue);">DevSecOps:</strong> SonarQube (SAST), DAST, Snyk (SCA), Trivy, Gitleaks
• <strong style="color:var(--blue);">AI & AIOps:</strong> Generative AI & RAG for DevOps, GCP AIOps anomaly detection
• <strong style="color:var(--blue);">Scripting:</strong> Python, Bash, Shell, Go
• <strong style="color:var(--blue);">Observability:</strong> Prometheus, Grafana, ELK Stack, CloudWatch`;
    }

    // Cloud / Azure queries
    if (/\b(cloud|azure|gcp|aws|google cloud|amazon|microsoft azure|hyperscaler)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis is an enterprise multi-cloud specialist with deep hands-on expertise across all 3 leading providers:
• <strong style="color:var(--blue);">Google Cloud Platform (GCP):</strong> GKE, Compute Engine, Cloud SQL, VPC, Cloud Operations, AIOps
• <strong style="color:var(--blue);">Amazon Web Services (AWS):</strong> EKS, EC2, S3, RDS, CloudWatch, DynamoDB, IAM
• <strong style="color:var(--blue);">Microsoft Azure:</strong> AKS, Virtual Machines, Azure Virtual Networks, Blob Storage, Entra ID, Azure DevOps`;
    }

    // Email queries
    if (/\b(email|mail|inbox|send email)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> You can contact Anis directly at: <a href="mailto:contact@anisahmed.in" style="color:var(--blue); text-decoration:underline; font-weight:700;">contact@anisahmed.in</a>`;
    }

    // GitHub queries
    if (/\b(github|git|repos|repositories|code)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Explore Anis's open-source repositories and code on GitHub: <a href="https://github.com/anisahmed01" target="_blank" style="color:var(--blue); text-decoration:underline; font-weight:700;">https://github.com/anisahmed01</a>`;
    }

    // Contact / Hire queries
    if (/\b(contact|hire|hiring|reach out|touch|message|talk)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis is open to Senior DevOps & Cloud Platform opportunities. Reach out via email at <a href="mailto:contact@anisahmed.in" style="color:var(--blue); text-decoration:underline;">contact@anisahmed.in</a> or explore his code on <a href="https://github.com/anisahmed01" target="_blank" style="color:var(--blue); text-decoration:underline;">GitHub</a>.`;
    }

    // Projects queries
    if (/\b(project|projects|portfolio|work|architectures)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis has engineered 5 flagship production projects:
1. <strong>Multi-Cloud K8s Delivery Engine</strong> (GKE, EKS, ArgoCD Canary)
2. <strong>Automated Shift-Left DevSecOps Matrix</strong> (SonarQube, Snyk, Trivy)
3. <strong>Event-Driven SRE Auto-Remediation</strong> (Python & CloudWatch)
4. <strong>Modular Multi-Cloud Terraform Framework</strong> with OPA Rego
5. <strong>Enterprise Observability Stack</strong> (Prometheus, Grafana, ELK)
<em>(Run <code>cat projects.txt</code> to read detailed specifications)</em>`;
    }

    // Company / current workplace queries (strict privacy)
    if (/\b(company|employer|where do you work|workplace|current company|organization)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis works as a Senior DevOps Engineer based in Delhi, India, managing enterprise multi-cloud infrastructure across GCP, AWS, and Azure. (Specific employer details withheld for privacy).`;
    }

    // Location queries
    if (/\b(location|where are you|city|country|based|relocate|remote)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis is based in <strong>Delhi, India</strong>, and is open to remote global opportunities.`;
    }

    // Greetings
    if (/^(hi|hello|hey|yo|greetings|hola|howdy)(\s.*)?$/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Hello! 👋 I am Anis Ahmed's interactive terminal assistant. You can ask me about his <em>experience</em>, <em>skills</em>, <em>projects</em>, or run Linux commands like <code>ls</code>, <code>pwd</code>, <code>cat mission.txt</code>, and <code>kubectl get nodes</code>.`;
    }

    // Certifications
    if (/\b(cert|certs|certification|certifications)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis's core proficiencies include Multi-Cloud Architecture (GCP, AWS, Azure), Kubernetes Container Orchestration (GKE, EKS, AKS), Terraform Infrastructure as Code, and Shift-Left DevSecOps.`;
    }

    // About / Bio
    if (/\b(about|who are you|who is anis|bio|summary)\b/.test(q)) {
      return `<span style="color:var(--emerald); font-weight:700;">🤖 AI Assistant:</span> Anis Ahmed is a Senior DevOps Engineer with 5.5 years of experience specializing in multi-cloud engineering across GCP, AWS, and Azure, Kubernetes, Terraform, and automated DevSecOps pipelines.`;
    }

    return null;
  }

  function executeCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    cmdHistory.push(raw);
    historyIdx = cmdHistory.length;

    // Display user input prompt
    appendTerminalOutput(`<span style="color:var(--blue); font-weight:600;">$</span> <span style="color:#ffffff;">${raw}</span>`);

    const lower = trimmed.toLowerCase();
    const parts = lower.split(/\s+/);
    const primaryCmd = parts[0];
    const args = parts.slice(1);

    // 1. Direct command match in commands dictionary
    if (commands[lower]) {
      const res = commands[lower]();
      if (res) appendTerminalOutput(res);
      return;
    }

    // 2. Linux 'cat' command parser (e.g. 'cat mission.txt', 'cat experience.txt')
    if (primaryCmd === 'cat') {
      if (args.length === 0) {
        appendTerminalOutput(`<span style="color:var(--amber);">usage: cat &lt;filename&gt;</span>\nTry: <code>cat mission.txt</code> or run <code>ls</code> to see available files.`);
        return;
      }
      let filename = args[0];
      // Normalize filename if .txt was omitted
      if (!virtualFS[filename] && virtualFS[filename + '.txt']) {
        filename = filename + '.txt';
      }
      if (virtualFS[filename]) {
        appendTerminalOutput(virtualFS[filename]);
      } else {
        appendTerminalOutput(`<span style="color:var(--red);">cat: ${args[0]}: No such file or directory</span>\nType <code>ls</code> to view accessible files.`);
      }
      return;
    }

    // 3. Linux 'ls' or 'dir' command parser
    if (primaryCmd === 'ls' || primaryCmd === 'dir') {
      const isLong = args.includes('-l') || args.includes('-la') || args.includes('-al');
      if (isLong) {
        let output = `total 28\n`;
        output += `drwxr-xr-x 2 anisahmed devops 4096 Nov 09 18:45 .\n`;
        output += `drwxr-xr-x 3 root       root   4096 Nov 09 18:45 ..\n`;
        for (const [name, content] of Object.entries(virtualFS)) {
          const size = content.length;
          output += `-rw-r--r-- 1 anisahmed devops ${String(size).padStart(4, ' ')} Nov 09 18:45 <span style="color:var(--emerald);">${name}</span>\n`;
        }
        appendTerminalOutput(output.trim());
      } else {
        const fileList = Object.keys(virtualFS).map(f => `<span style="color:var(--emerald);">${f}</span>`).join('   ');
        appendTerminalOutput(fileList);
      }
      return;
    }

    // 4. Linux 'cd' command parser
    if (primaryCmd === 'cd') {
      const target = args[0] || '~';
      if (target === '~' || target === '/home/anisahmed' || target === '') {
        currentDir = '/home/anisahmed';
        appendTerminalOutput(`<span style="color:var(--muted);">Switched to ${currentDir}</span>`);
      } else if (target === '..' || target === '/') {
        currentDir = '/';
        appendTerminalOutput(`<span style="color:var(--muted);">Switched to /</span>`);
      } else if (target === '/root') {
        appendTerminalOutput(`<span style="color:var(--red);">bash: cd: /root: Permission denied</span>`);
      } else {
        appendTerminalOutput(`<span style="color:var(--muted);">Switched to /home/anisahmed/${target}</span>`);
      }
      return;
    }

    // 5. Linux 'echo' command parser
    if (primaryCmd === 'echo') {
      const msg = trimmed.substring(5).trim();
      appendTerminalOutput(msg || '');
      return;
    }

    // 6. Linux 'ping' command parser
    if (primaryCmd === 'ping') {
      const host = args[0] || 'anisahmed.in';
      appendTerminalOutput(`PING ${host} (104.21.54.20): 56 data bytes
64 bytes from ${host}: icmp_seq=1 ttl=58 time=14.2 ms
64 bytes from ${host}: icmp_seq=2 ttl=58 time=13.9 ms
64 bytes from ${host}: icmp_seq=3 ttl=58 time=14.1 ms
--- ${host} ping statistics ---
3 packets transmitted, 3 packets received, 0.0% packet loss`);
      return;
    }

    // 7. Linux 'curl' command parser
    if (primaryCmd === 'curl') {
      const url = args[0] || 'https://anisahmed.in/api/status';
      appendTerminalOutput(`HTTP/2 200 OK
content-type: application/json; charset=utf-8
server: cloudflare

{
  "status": "UP",
  "author": "Anis Ahmed",
  "role": "Senior DevOps Engineer",
  "experience_years": 5.5,
  "cluster_availability": "99.99%",
  "cloud_providers": ["GCP", "AWS"],
  "kubernetes": "Ready"
}`);
      return;
    }

    // 8. Linux 'sudo' command parser
    if (primaryCmd === 'sudo') {
      appendTerminalOutput(`<span style="color:var(--emerald);">[sudo] privilege granted:</span> User <code>anisahmed</code> already holds Cloud Platform Administrator credentials.`);
      return;
    }

    // 9. AI Chatbot conversational intent handler
    const aiAnswer = matchAIQuery(lower);
    if (aiAnswer) {
      appendTerminalOutput(aiAnswer);
      return;
    }

    // 10. Fallback: command not found with helpful suggestion
    appendTerminalOutput(`
<span style="color:var(--red);">bash: command not found: ${raw}</span>
Type <span style="color:var(--blue); font-weight:700;">help</span> to see all supported DevOps commands and AI queries, or try <code>cat mission.txt</code>.
`);
  }

  // Click on terminal body focuses the input
  terminal.addEventListener('click', () => {
    input.focus();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = input.value;
      input.value = '';
      executeCommand(val);
    } else if (e.key === 'ArrowUp') {
      if (historyIdx > 0) {
        historyIdx--;
        input.value = cmdHistory[historyIdx] || '';
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIdx < cmdHistory.length - 1) {
        historyIdx++;
        input.value = cmdHistory[historyIdx] || '';
      } else {
        historyIdx = cmdHistory.length;
        input.value = '';
      }
    }
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const cmd = chip.getAttribute('data-cmd') || chip.innerText.trim();
      executeCommand(cmd);
    });
  });
}

// ==========================================
// 5. VISITOR & PROFILE ANALYTICS TELEMETRY
// ==========================================
function initVisitorAnalytics() {
  const userVisitsElem = document.getElementById('userVisitCount');
  const globalViewsElem = document.getElementById('globalProfileViews');

  const BASELINE_VIEWS = 1450;
  const userVisitsKey = 'anis_user_visits_count';
  const totalViewsKey = 'anis_total_views_count';

  let userVisits = parseInt(localStorage.getItem(userVisitsKey) || '0', 10);
  let storedViews = parseInt(localStorage.getItem(totalViewsKey) || '0', 10);

  // Initialize from BASELINE_VIEWS (1,450) or increment on every visit
  let totalViews;
  if (!storedViews || storedViews < BASELINE_VIEWS) {
    totalViews = BASELINE_VIEWS;
  } else {
    totalViews = storedViews + 1;
  }

  // Increment user visits on every page visit
  userVisits = (isNaN(userVisits) ? 0 : userVisits) + 1;

  localStorage.setItem(userVisitsKey, userVisits);
  localStorage.setItem(totalViewsKey, totalViews);

  // Update DOM displays (strictly clean formatted numbers)
  if (userVisitsElem) {
    userVisitsElem.innerText = userVisits <= 1 ? '#1 (First)' : `#${userVisits}`;
  }

  if (globalViewsElem) {
    globalViewsElem.innerText = totalViews.toLocaleString();
  }

  // Live GoatCounter genuine count integration (with safe fallback)
  if (window.fetch) {
    fetch('https://anisahmed.goatcounter.com/counter/%2F.json')
      .then(res => res.json())
      .then(data => {
        if (data && data.count) {
          const rawCount = parseInt(String(data.count).replace(/[^0-9]/g, ''), 10);
          if (!isNaN(rawCount) && rawCount > 0) {
            const verifiedTotal = BASELINE_VIEWS + rawCount;
            if (verifiedTotal > totalViews) {
              totalViews = verifiedTotal;
              localStorage.setItem(totalViewsKey, totalViews);
              if (globalViewsElem) {
                globalViewsElem.innerText = totalViews.toLocaleString();
              }
            }
          }
        }
      })
      .catch(() => { });
  }

  // Picture download privacy protection (blocks right-click & drag)
  const portraitCapsule = document.querySelector('.hero-portrait-capsule');
  if (portraitCapsule) {
    portraitCapsule.addEventListener('contextmenu', (e) => e.preventDefault());
    portraitCapsule.addEventListener('dragstart', (e) => e.preventDefault());
  }
}

// ==========================================
// 6. FLOATING RIGHT-SIDE HOVER SECTION JUMPER
// ==========================================
// ==========================================
// 6. MASTER UNIFIED NAVIGATION ENGINE (PERFECT TRAJECTORY, SMOOTH SCROLL & TOUCH)
// ==========================================
function initMasterUnifiedNavigator() {
  const slider = document.querySelector('.nav-glass-slider');
  const headerLinks = document.querySelectorAll('.glass-nav-container a');
  const homeBrand = document.querySelector('.brand.brand-home');
  const sideWrapper = document.querySelector('.side-nav-wrapper');
  const sideTrigger = document.querySelector('.side-nav-trigger');
  const sideItems = document.querySelectorAll('.side-nav-item');
  const sideSlider = document.querySelector('.side-nav-slider');

  const SECTIONS = ['home', 'about', 'pipeline', 'devsecops', 'skills', 'projects', 'experience', 'contact'];

  let currentActiveSection = 'home';
  let isNavClicking = false;
  let scrollAnimFrame = null;

  // Touch vs Mouse Detection (Prevents iOS/Android simulated :hover lockups)
  window.addEventListener('touchstart', () => {
    document.documentElement.classList.add('touch-device');
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      document.documentElement.classList.remove('touch-device');
    }
  }, { passive: true });

  // Cancel programmatic scroll gracefully if user scrolls manually
  ['wheel', 'touchmove'].forEach((evt) => {
    window.addEventListener(evt, () => {
      if (scrollAnimFrame) {
        cancelAnimationFrame(scrollAnimFrame);
        scrollAnimFrame = null;
        document.documentElement.style.scrollBehavior = '';
        isNavClicking = false;
      }
    }, { passive: true });
  });

  // 1. Unified Smooth Scroll Animation (Consistent 560ms curve across all controls)
  const UNIFIED_SCROLL_MS = 560;

  function smoothScrollTo(targetY, duration = UNIFIED_SCROLL_MS, onComplete) {
    if (scrollAnimFrame) cancelAnimationFrame(scrollAnimFrame);

    const htmlEl = document.documentElement;
    const startY = window.pageYOffset || htmlEl.scrollTop;
    const distance = targetY - startY;

    if (Math.abs(distance) < 4) {
      if (onComplete) onComplete();
      return;
    }

    const startTime = performance.now();

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        scrollAnimFrame = requestAnimationFrame(step);
      } else {
        scrollAnimFrame = null;
        if (onComplete) onComplete();
      }
    }

    scrollAnimFrame = requestAnimationFrame(step);
  }

  // 2. Smooth Horizontal Slider Mover (Top Navbar)
  function moveSliderToLink(targetLink, isPulse = false) {
    if (!slider || !targetLink) return;
    const left = targetLink.offsetLeft;
    const width = targetLink.offsetWidth;
    slider.style.transform = `translate3d(${left}px, 0, 0)`;
    slider.style.width = `${width}px`;
    slider.style.opacity = '1';

    if (isPulse) {
      slider.classList.remove('glass-pulse');
      void slider.offsetWidth;
      slider.classList.add('glass-pulse');
      setTimeout(() => slider.classList.remove('glass-pulse'), 480);
    }
  }

  // 3. Smooth Vertical Slider Mover (Inside Hamburger Drawer)
  function moveSideSliderToItem(targetItem) {
    if (!sideSlider || !targetItem) return;
    const top = targetItem.offsetTop;
    const height = targetItem.offsetHeight;
    sideSlider.style.transform = `translate3d(0, ${top}px, 0)`;
    sideSlider.style.height = `${height}px`;
    sideSlider.style.opacity = '1';
  }

  // 4. Master Sync Function: Synchronizes Header Pill, Home Hut, and Hamburger Pill together
  function syncAllNavigators(sectionId, isUserClick = false) {
    currentActiveSection = sectionId;

    // A. Home section active
    if (sectionId === 'home') {
      if (homeBrand) homeBrand.classList.add('active-home');
      headerLinks.forEach(link => link.classList.remove('active-link'));
      if (slider) slider.style.opacity = '0';

      let homeSideItem = null;
      sideItems.forEach(item => {
        const isHome = item.getAttribute('href') === '#home';
        item.classList.toggle('active-slide', isHome);
        if (isHome) homeSideItem = item;
      });
      if (homeSideItem) moveSideSliderToItem(homeSideItem);
      return;
    }

    // B. Internal sections active (about -> contact)
    if (homeBrand) homeBrand.classList.remove('active-home');

    let matchedLink = null;
    headerLinks.forEach(link => {
      const isMatch = (link.getAttribute('href') === `#${sectionId}`);
      link.classList.toggle('active-link', isMatch);
      if (isMatch) matchedLink = link;
    });

    if (matchedLink) {
      moveSliderToLink(matchedLink, isUserClick);
    }

    let matchedSideItem = null;
    sideItems.forEach(item => {
      const isMatch = item.getAttribute('href') === `#${sectionId}`;
      item.classList.toggle('active-slide', isMatch);
      if (isMatch) matchedSideItem = item;
    });
    if (matchedSideItem) {
      moveSideSliderToItem(matchedSideItem);
    }
  }

  // 5. Smooth Buttery Section Jump Helper
  function jumpToSection(secId) {
    isNavClicking = true;

    if (secId === 'home') {
      smoothScrollTo(0, UNIFIED_SCROLL_MS, () => {
        isNavClicking = false;
      });
      return;
    }

    const targetSec = document.getElementById(secId);
    if (!targetSec) {
      isNavClicking = false;
      return;
    }

    const navHeight = document.querySelector('.navbar')?.offsetHeight || 70;
    const isPinnedAppleStage = targetSec.classList.contains('apple-h-section');
    const offsetDelta = isPinnedAppleStage ? 0 : (navHeight - 8);
    const targetOffset = Math.max(0, targetSec.getBoundingClientRect().top + window.pageYOffset - offsetDelta);
    smoothScrollTo(targetOffset, UNIFIED_SCROLL_MS, () => {
      isNavClicking = false;
    });
  }

  window.__scrollToY = (targetY, duration = UNIFIED_SCROLL_MS) => {
    smoothScrollTo(targetY, duration);
  };

  window.__scrollToTopSmooth = () => {
    syncAllNavigators('home', true);
    jumpToSection('home');
  };

  // Hero & CTA anchor links share unified 560ms glide + nav sync
  document.querySelectorAll('.hero-actions a[href^="#"]').forEach((cta) => {
    cta.addEventListener('click', (e) => {
      e.preventDefault();
      const secId = cta.getAttribute('href').replace('#', '');
      syncAllNavigators(secId, true);
      jumpToSection(secId);
    });
  });

  // 6. Header Links: Click Handlers (Glides cleanly from current active link to clicked link)
  headerLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const secId = link.getAttribute('href').replace('#', '');
      syncAllNavigators(secId, true);
      jumpToSection(secId);
    });
  });

  // 7. Home Hut Logo: Click Handler
  if (homeBrand) {
    homeBrand.addEventListener('click', (e) => {
      e.preventDefault();
      syncAllNavigators('home', true);
      jumpToSection('home');
    });
  }

  // 8. Right Hamburger Navigation: Trigger & Items
  if (sideWrapper) {
    // Reposition vertical pill cleanly whenever drawer opens via hover on desktop
    sideWrapper.addEventListener('mouseenter', () => {
      if (!document.documentElement.classList.contains('touch-device')) {
        const activeSideItem = sideWrapper.querySelector(`.side-nav-item[href="#${currentActiveSection}"]`);
        if (activeSideItem) moveSideSliderToItem(activeSideItem);
      }
    });

    // Touch / Click toggle (Tap once opens, tap again closes!)
    if (sideTrigger) {
      sideTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const willOpen = !sideWrapper.classList.contains('is-open');
        sideWrapper.classList.toggle('is-open', willOpen);
        sideTrigger.blur();
        if (willOpen) {
          const activeSideItem = sideWrapper.querySelector(`.side-nav-item[href="#${currentActiveSection}"]`);
          if (activeSideItem) moveSideSliderToItem(activeSideItem);
        }
      });
    }

    // Click on Hamburger Drawer Item
    sideItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const secId = item.getAttribute('href').replace('#', '');

        // Tactile glass press feedback
        item.classList.add('glass-press');
        setTimeout(() => item.classList.remove('glass-press'), 300);

        // Immediately synchronize header pill + hamburger vertical pill
        syncAllNavigators(secId, true);

        // Buttery eased scroll jump
        jumpToSection(secId);

        // On mobile/touch, close drawer smoothly after sliding pill lands
        if (document.documentElement.classList.contains('touch-device') || window.innerWidth <= 900) {
          setTimeout(() => sideWrapper.classList.remove('is-open'), 420);
        } else {
          sideWrapper.classList.remove('is-open');
        }
      });
    });

    // Close drawer when tapping/clicking anywhere outside
    document.addEventListener('click', (e) => {
      if (!sideWrapper.contains(e.target)) {
        sideWrapper.classList.remove('is-open');
      }
    });
  }

  // 9. Checkpoint Scroll Position Detection (Cached Offsets, Zero Layout Thrashing)
  const sectionOffsets = {};

  function cacheSectionOffsets() {
    const curY = window.pageYOffset || document.documentElement.scrollTop || 0;
    SECTIONS.forEach((id) => {
      if (id === 'home') return;
      const el = document.getElementById(id);
      if (el) {
        sectionOffsets[id] = el.getBoundingClientRect().top + curY;
      }
    });
  }

  function detectActiveSection(metrics) {
    if (isNavClicking) return;

    const m = metrics || UnifiedScrollHub.getMetrics();
    const scrollY = m.scrollY;

    if (scrollY < 220) {
      if (currentActiveSection !== 'home') syncAllNavigators('home');
      return;
    }

    if (scrollY >= (m.maxScroll - 60)) {
      if (currentActiveSection !== 'contact') syncAllNavigators('contact');
      return;
    }

    const checkpointY = scrollY + m.innerH * 0.35;
    let activeId = 'about';

    for (const id of SECTIONS) {
      if (id === 'home') continue;
      if (sectionOffsets[id] !== undefined && sectionOffsets[id] <= checkpointY) {
        activeId = id;
      }
    }

    if (activeId !== currentActiveSection) {
      syncAllNavigators(activeId, false);
    }
  }

  cacheSectionOffsets();
  UnifiedScrollHub.register(
    (m) => detectActiveSection(m),
    () => {
      cacheSectionOffsets();
      if (currentActiveSection !== 'home') {
        const activeLink = document.querySelector(`.glass-nav-container a[href="#${currentActiveSection}"]`);
        if (activeLink) moveSliderToLink(activeLink, false);
      }
      const activeSide = document.querySelector(`.side-nav-item[href="#${currentActiveSection}"]`);
      if (activeSide) moveSideSliderToItem(activeSide);
    }
  );

  // Initial Sync on Page Load
  setTimeout(() => {
    cacheSectionOffsets();
    detectActiveSection();
    if (currentActiveSection !== 'home') {
      const activeLink = document.querySelector(`.glass-nav-container a[href="#${currentActiveSection}"]`);
      if (activeLink) moveSliderToLink(activeLink, false);
    }
    const activeSide = document.querySelector(`.side-nav-item[href="#${currentActiveSection}"]`);
    if (activeSide) moveSideSliderToItem(activeSide);
  }, 180);
}

// ==========================================
// 7. VELOCITY-REACTIVE MULTI-CLOUD MARQUEE
// ==========================================
function initVelocityMarquee() {
  const section = document.getElementById('tech-marquee');
  if (!section) return;

  const skewWrap = section.querySelector('.marquee-rows-skew');
  const rows = Array.from(section.querySelectorAll('[data-marquee-row]'));
  if (!rows.length) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const offsets = rows.map((_, idx) => (idx % 2 === 0 ? 0 : -50));
  const baseSpeeds = rows.map((row) => parseFloat(row.getAttribute('data-speed') || '0.022'));
  const dirs = rows.map((row) => parseFloat(row.getAttribute('data-dir') || '-1'));

  let lastScrollY = UnifiedScrollHub.getMetrics().scrollY;
  let velocityBoost = 0;
  let targetSkew = 0;
  let currentSkew = 0;
  let lastTime = performance.now();
  let isVisible = false;
  let rafId = null;

  function startTicker() {
    if (!rafId && isVisible) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function stopTicker() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? false;
      if (isVisible) startTicker();
      else stopTicker();
    }, { threshold: 0 });
    obs.observe(section);
  } else {
    isVisible = true;
    startTicker();
  }

  UnifiedScrollHub.register((m) => {
    if (!isVisible) return;
    const delta = m.scrollY - lastScrollY;
    lastScrollY = m.scrollY;
    velocityBoost = Math.min(3.5, velocityBoost + Math.abs(delta) * 0.04);
    targetSkew = Math.max(-5, Math.min(5, -delta * 0.12));
  });

  function tick(now) {
    if (!isVisible) {
      rafId = null;
      return;
    }

    const dt = Math.min(48, now - lastTime);
    lastTime = now;

    const speedMult = 1 + velocityBoost;
    rows.forEach((row, idx) => {
      offsets[idx] += dirs[idx] * baseSpeeds[idx] * speedMult * (dt / 16.67);
      if (dirs[idx] < 0 && offsets[idx] <= -50) offsets[idx] += 50;
      if (dirs[idx] > 0 && offsets[idx] >= 0) offsets[idx] -= 50;
      row.style.transform = `translate3d(${offsets[idx].toFixed(3)}%, 0, 0)`;
    });

    currentSkew += (targetSkew - currentSkew) * 0.14;
    if (skewWrap && Math.abs(currentSkew) > 0.02) {
      skewWrap.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
    } else if (skewWrap && skewWrap.style.transform) {
      skewWrap.style.transform = '';
    }

    velocityBoost *= 0.9;
    targetSkew *= 0.85;
    rafId = requestAnimationFrame(tick);
  }
}

// ==========================================
// 8. CURSOR-TRACKING SPOTLIGHT (SHOWCASE CARDS)
// ==========================================
function initCardSpotlight() {
  const cards = document.querySelectorAll('[data-fx-spot]');
  if (!cards.length) return;

  cards.forEach((card) => {
    let rafId = null;
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--fx-x', `${(clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--fx-y', `${(clientY - rect.top).toFixed(1)}px`);
      });
    }, { passive: true });
  });
}

// ==========================================
// 9. UNIFIED APPLE-STYLE STICKY HORIZONTAL ENGINE
//    Drives #devsecops, #skills (2x2 desktop / 1x1 mobile), and #projects
// ==========================================
function createAppleHorizontalStage(config) {
  const section = document.getElementById(config.id);
  if (!section) return;

  const bgLayers = Array.from(section.querySelectorAll('[data-stage-bg]'));
  const jumpDots = Array.from(section.querySelectorAll('.apple-jump-dot'));
  const counterText = section.querySelector('.apple-counter-text');
  const progressFill = section.querySelector('.apple-progress-fill');

  const accents = config.accents || ['#54c8ff', '#a78bfa', '#57e6a5', '#ff9f0a', '#38bdf8', '#ff7285'];
  let currentProgress = 0;
  let lastActiveKey = '';
  let cachedTop = 0;
  let cachedRange = 1;
  let wasMobile = window.innerWidth <= 900;

  function getActiveConfig() {
    const isMobile = window.innerWidth <= 900;
    const selector = (isMobile && config.mobileSlideSelector)
      ? config.mobileSlideSelector
      : config.desktopSlideSelector;
    const slides = Array.from(section.querySelectorAll(selector));
    const isPairedDesktop = Boolean(!isMobile && config.pairedDesktop);
    return { isMobile, slides, isPairedDesktop };
  }

  function clearUnusedSlideStyles(allSelectors) {
    allSelectors.forEach((sel) => {
      section.querySelectorAll(sel).forEach((el) => {
        el.style.transform = '';
        el.style.opacity = '';
        el.style.visibility = '';
        el.style.zIndex = '';
        el.style.pointerEvents = '';
        el.classList.remove('is-active-slide');
      });
    });
  }

  function measureStage() {
    const curY = window.pageYOffset || document.documentElement.scrollTop || 0;
    cachedTop = section.getBoundingClientRect().top + curY;
    cachedRange = Math.max(1, section.offsetHeight - window.innerHeight);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function renderProgress(p) {
    const { isMobile, slides, isPairedDesktop } = getActiveConfig();
    const total = slides.length;
    if (total < 2) return;

    const pos = Math.max(0, Math.min(total - 1, p * (total - 1)));
    const slotIndex = Math.min(total - 2, Math.floor(pos));
    const localPos = pos - slotIndex;

    // Symmetric centered dwell plateau: every card stays locked still in [k - holdHalf, k + holdHalf]
    const holdHalf = isMobile ? 0.22 : 0.24;
    let eased = 0;
    if (localPos <= holdHalf) {
      eased = 0;
    } else if (localPos >= (1 - holdHalf)) {
      eased = 1;
    } else {
      const u = (localPos - holdHalf) / (1 - 2 * holdHalf);
      eased = easeInOutCubic(u);
    }

    const activeIdx = eased >= 0.5 ? slotIndex + 1 : slotIndex;

    slides.forEach((slide, i) => {
      if (i < slotIndex || i > slotIndex + 1) {
        slide.style.visibility = 'hidden';
        slide.style.opacity = '0';
        slide.style.pointerEvents = 'none';
        slide.style.zIndex = '1';
        slide.classList.remove('is-active-slide');
        return;
      }

      let x = 0;
      let op = 1;
      let sc = 1;
      let z = 4;
      let pe = 'auto';

      if (i === slotIndex) {
        x = -104 * eased;
        op = 1 - eased;
        sc = 1 - 0.05 * eased;
        z = eased < 0.5 ? 4 : 3;
        pe = eased < 0.5 ? 'auto' : 'none';
      } else {
        x = 104 * (1 - eased);
        op = eased;
        sc = 0.95 + 0.05 * eased;
        z = eased >= 0.5 ? 4 : 3;
        pe = eased >= 0.5 ? 'auto' : 'none';
      }

      if (op <= 0.005) {
        slide.style.visibility = 'hidden';
        slide.style.opacity = '0';
        slide.style.pointerEvents = 'none';
      } else {
        slide.style.visibility = 'visible';
        slide.style.transform = `translate3d(${x.toFixed(2)}%, 0, 0) scale(${sc.toFixed(4)})`;
        slide.style.opacity = op.toFixed(3);
        slide.style.zIndex = String(z);
        slide.style.pointerEvents = pe;
      }
      slide.classList.toggle('is-active-slide', i === activeIdx);
    });

    bgLayers.forEach((bg, i) => {
      let bgOp = 0;
      if (i === slotIndex) bgOp = 1 - eased;
      else if (i === slotIndex + 1) bgOp = eased;
      bg.style.opacity = bgOp.toFixed(3);
    });

    if (progressFill) {
      progressFill.style.transform = `scaleX(${Math.max(0.05, p).toFixed(4)})`;
    }

    const activeKey = `${activeIdx}-${isPairedDesktop ? 'pair' : 'single'}`;
    if (activeKey !== lastActiveKey) {
      lastActiveKey = activeKey;
      const accent = accents[activeIdx % accents.length];
      section.style.setProperty('--stage-accent', accent);

      if (counterText) {
        if (isPairedDesktop) {
          const startNum = activeIdx * 2 + 1;
          const endNum = Math.min(6, startNum + 1);
          counterText.textContent = `0${startNum}–0${endNum} / 06`;
        } else {
          counterText.textContent = `0${activeIdx + 1} / 0${total}`;
        }
      }

      jumpDots.forEach((dot, idx) => {
        const isDotActive = isPairedDesktop
          ? (Math.floor(idx / 2) === activeIdx)
          : (idx === activeIdx);
        dot.classList.toggle('is-active', isDotActive);
      });
    }
  }

  function syncFromMetrics(m) {
    const scrollY = m ? m.scrollY : (window.pageYOffset || document.documentElement.scrollTop || 0);
    const nextProgress = Math.max(0, Math.min(1, (scrollY - cachedTop) / cachedRange));
    if (Math.abs(nextProgress - currentProgress) < 0.0002 && lastActiveKey !== '') return;
    currentProgress = nextProgress;
    renderProgress(currentProgress);
  }

  jumpDots.forEach((dot, idx) => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      measureStage();
      const { slides, isPairedDesktop } = getActiveConfig();
      const total = slides.length;
      const targetSlideIdx = isPairedDesktop ? Math.floor(idx / 2) : idx;

      const fraction = total > 1 ? (targetSlideIdx / (total - 1)) : 0;
      const targetY = Math.round(cachedTop + cachedRange * Math.min(1, Math.max(0, fraction)));

      if (typeof window.__scrollToY === 'function') {
        window.__scrollToY(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  measureStage();
  syncFromMetrics(UnifiedScrollHub.getMetrics());

  UnifiedScrollHub.register(
    (m) => syncFromMetrics(m),
    (m) => {
      const nowMobile = m.innerW <= 900;
      if (nowMobile !== wasMobile && config.mobileSlideSelector) {
        clearUnusedSlideStyles([config.desktopSlideSelector, config.mobileSlideSelector]);
        wasMobile = nowMobile;
        lastActiveKey = '';
      }
      measureStage();
      currentProgress = -1;
      syncFromMetrics(m);
    }
  );
}

function initAllAppleHorizontalStages() {
  createAppleHorizontalStage({
    id: 'devsecops',
    desktopSlideSelector: '.devsecops-card',
    accents: ['#ff7285', '#54c8ff', '#a78bfa', '#38bdf8', '#57e6a5', '#c084fc']
  });

  createAppleHorizontalStage({
    id: 'skills',
    desktopSlideSelector: '.skill-pair-slide',
    mobileSlideSelector: '.skill-card',
    pairedDesktop: true,
    accents: ['#54c8ff', '#a78bfa', '#57e6a5', '#38bdf8', '#ff9f0a', '#ff7285']
  });

  createAppleHorizontalStage({
    id: 'projects',
    desktopSlideSelector: '.project-card',
    accents: ['#54c8ff', '#a78bfa', '#57e6a5', '#ff9f0a', '#38bdf8']
  });
}

// ==========================================
// 10. BACK-TO-TOP CIRCULAR SCROLL PROGRESS BUTTON
// ==========================================
function initBackToTopRing() {
  const btn = document.getElementById('backToTopBtn');
  const ringCircle = document.getElementById('backToTopCircle');
  if (!btn || !ringCircle) return;

  const radius = parseFloat(ringCircle.getAttribute('r') || '21');
  const circumference = 2 * Math.PI * radius;
  ringCircle.style.strokeDasharray = `${circumference}`;
  ringCircle.style.strokeDashoffset = `${circumference}`;

  function syncRing(m) {
    const metrics = m || UnifiedScrollHub.getMetrics();
    const progress = Math.max(0, Math.min(1, metrics.scrollY / metrics.maxScroll));
    ringCircle.style.strokeDashoffset = (circumference * (1 - progress)).toFixed(2);
    btn.classList.toggle('is-visible', metrics.scrollY > 160);
  }

  UnifiedScrollHub.register((m) => syncRing(m), (m) => syncRing(m));

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window.__scrollToTopSmooth === 'function') {
      window.__scrollToTopSmooth();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  syncRing();
}
