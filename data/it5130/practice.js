/* IT5130 Cloud Computing – drag-and-drop and fill-in-the-blank practice (the exam is computer-based).
   dnd kinds: "sort" (items into groups), "match" (pairs), "order" (steps in sequence).
   blanks: {{answer|alternative}} marks a blank; bank (optional) is shown as a word bank. */
var M = DATA.mod("IT5130");
M.dnd = [
  { id: "d1", lec: 2, kind: "sort", title: "Service models: IaaS, PaaS or SaaS?", buckets: ["IaaS", "PaaS", "SaaS"], items: [
    { t: "Amazon EC2 virtual servers", b: "IaaS" }, { t: "Google Compute Engine", b: "IaaS" }, { t: "DigitalOcean droplets", b: "IaaS" }, { t: "Rackspace OpenCloud", b: "IaaS" },
    { t: "Google App Engine", b: "PaaS" }, { t: "OpenShift", b: "PaaS" }, { t: "Elastic Kubernetes Service (AWS)", b: "PaaS" }, { t: "Provider supplies middleware, development tools and database management", b: "PaaS" },
    { t: "JIRA project management", b: "SaaS" }, { t: "Dropbox file sharing", b: "SaaS" }, { t: "Office 365", b: "SaaS" }, { t: "Hosted CRM or ERP used through a web browser", b: "SaaS" } ] },
  { id: "d2", lec: 2, kind: "sort", title: "Deployment models: public, private or hybrid?", buckets: ["Public cloud", "Private cloud", "Hybrid cloud"], items: [
    { t: "Hardware shared with other tenants", b: "Public cloud" }, { t: "Near-unlimited on-demand scalability, pay for what you use", b: "Public cloud" }, { t: "Example: AWS", b: "Public cloud" },
    { t: "Dedicated infrastructure used by a single organisation", b: "Private cloud" }, { t: "Preferred by government agencies and financial institutions", b: "Private cloud" }, { t: "Example: the SLT private cloud", b: "Private cloud" },
    { t: "Cloudbursting into a public cloud during a demand spike", b: "Hybrid cloud" }, { t: "Sensitive data stays in-house, high-volume web mail in the provider", b: "Hybrid cloud" }, { t: "Workloads can be migrated gradually over time", b: "Hybrid cloud" } ] },
  { id: "d3", lec: 2, kind: "sort", title: "Types of virtualization", buckets: ["Server", "Storage", "Network", "Desktop"], items: [
    { t: "Hypervisor", b: "Server" }, { t: "Virtual machines", b: "Server" }, { t: "Logical volume manager (LVM)", b: "Storage" }, { t: "RAID arrays and SAN", b: "Storage" },
    { t: "Software Defined Networking (SDN)", b: "Network" }, { t: "Network Function Virtualization (NFV)", b: "Network" }, { t: "VLAN", b: "Network" }, { t: "Virtual Desktop Infrastructure (VDI)", b: "Desktop" } ] },
  { id: "d4", lec: 4, kind: "match", title: "Match the virtualization term", pairs: [
    ["Hypervisor (VMM)", "Software, firmware or hardware that creates and runs virtual machines"],
    ["Virtual machine", "An emulation of a computer with its own kernel, OS and libraries"],
    ["Template", "A master copy of a VM with a guest OS, applications and configuration"],
    ["Clone", "A virtual machine that is an exact copy of the original"],
    ["Snapshot", "Captures settings, disk and (optionally) memory state so you can roll back a patch"],
    ["vApp", "A collection of pre-configured VMs bundling applications with the OS they need"],
    ["OVA", "A single zip file of all the files in an OVF directory"] ] },
  { id: "d5", lec: 4, kind: "sort", title: "VM management operations", buckets: ["Creating VMs", "Modifying VMs", "Migrating VMs"], items: [
    { t: "Deploy from a template", b: "Creating VMs" }, { t: "Clone an existing machine", b: "Creating VMs" }, { t: "Import a .ova file", b: "Creating VMs" },
    { t: "Increase the RAM allocation", b: "Modifying VMs" }, { t: "Add CPUs", b: "Modifying VMs" }, { t: "Enlarge the system disk", b: "Modifying VMs" },
    { t: "Live migration", b: "Migrating VMs" }, { t: "Load-balancing migration", b: "Migrating VMs" }, { t: "Energy-efficient migration", b: "Migrating VMs" } ] },
  { id: "d6", lec: 4, kind: "order", title: "Plan to virtualize a physical data centre (order the steps)", steps: [
    "Assess and inventory the existing servers, applications and utilisation",
    "Select the workloads to virtualize and estimate the consolidation ratio",
    "Choose the hypervisor and the hardware platform (hosts, storage, network)",
    "Design high availability, backup and security for the virtual environment",
    "Pilot, then migrate the servers (physical to virtual) in phases",
    "Test, monitor and optimise capacity" ] },
  { id: "d7", lec: 5, kind: "sort", title: "SDN: control plane or data plane?", buckets: ["Control plane", "Data plane"], items: [
    { t: "Decides which path a packet takes", b: "Control plane" }, { t: "Routing protocols and firewall code", b: "Control plane" }, { t: "Logically centralised in the SDN controller", b: "Control plane" }, { t: "Runs as software on general-purpose hardware", b: "Control plane" },
    { t: "Forwards or drops packets", b: "Data plane" }, { t: "Simple switch hardware with a flow table", b: "Data plane" }, { t: "Programmed through the OpenFlow southbound API", b: "Data plane" } ] },
  { id: "d8", lec: 5, kind: "order", title: "OpenFlow: reactive flow insertion (order the steps)", steps: [
    "A packet that matches no flow entry reaches the OpenFlow switch",
    "The switch sends the packet to the controller",
    "The controller acquires the route from the packet header information",
    "The controller inserts a flow entry into the switch",
    "Later packets are forwarded by the switch using the flow table" ] },
  { id: "d9", lec: 5, kind: "match", title: "SDN and OpenFlow vocabulary", pairs: [
    ["Southbound API", "Standard interface between controller and switches (OpenFlow)"],
    ["Northbound API", "Interface between controller and applications, not standardised yet"],
    ["Flow table", "Match fields, counters and actions held in the OpenFlow switch"],
    ["Proactive insertion", "Flows installed before packets arrive: fast, but cannot reflect current traffic"],
    ["Reactive insertion", "Flow queried from the controller on a miss: slower, reflects current traffic"],
    ["Mininet", "SDN emulator that creates a realistic virtual network on a single machine"] ] },
  { id: "d10", lec: 7, kind: "sort", title: "Disaster recovery sites: hot, warm or cold?", buckets: ["Hot site", "Warm site", "Cold site"], items: [
    { t: "Fully configured and ready to operate within a few hours", b: "Hot site" }, { t: "Most expensive of the three options", b: "Hot site" }, { t: "Only the data and the people are missing", b: "Hot site" },
    { t: "Partly configured: HVAC and foundation infrastructure, but not the computers", b: "Warm site" }, { t: "Most widely used model", b: "Warm site" }, { t: "Equipment must be procured and configured after the disaster", b: "Warm site" },
    { t: "Essentially an empty data centre; may take weeks to activate", b: "Cold site" }, { t: "Least expensive but slowest to recover", b: "Cold site" }, { t: "Client must deliver all the equipment", b: "Cold site" } ] },
  { id: "d11", lec: 7, kind: "order", title: "High-availability checklist (order the stages)", steps: [
    "Define availability requirements",
    "Plan the high-availability architecture",
    "Perform end-to-end testing",
    "Deploy applications consistently",
    "Monitor application health" ] },
  { id: "d12", lec: 3, kind: "match", title: "VPC address sizes (CIDR)", pairs: [
    ["/16", "65,536 addresses"], ["/20", "4,096 addresses"], ["/22", "1,024 addresses"], ["/24", "256 addresses"], ["/28", "16 addresses"] ] },
  { id: "d13", lec: 3, kind: "sort", title: "Subnets: public or private?", buckets: ["Private subnet", "Public subnet (or private)"], items: [
    { t: "Data store instances", b: "Private subnet" }, { t: "Batch processing instances", b: "Private subnet" }, { t: "Back-end instances", b: "Private subnet" },
    { t: "Web application instances", b: "Public subnet (or private)" }, { t: "Has a route-table entry to an Internet gateway", b: "Public subnet (or private)" } ] },
  { id: "d14", lec: 9, kind: "sort", title: "Cloud security: which category is the threat in?", buckets: ["Data related", "Application related", "CSP level", "Network level"], items: [
    { t: "Data remanence", b: "Data related" }, { t: "Data lock-in", b: "Data related" }, { t: "Cookie poisoning", b: "Application related" }, { t: "Hidden field manipulation", b: "Application related" }, { t: "Backdoor and debug option", b: "Application related" },
    { t: "Guest hopping attack", b: "CSP level" }, { t: "Side channel attack", b: "CSP level" }, { t: "Malicious insider", b: "CSP level" }, { t: "Domain hijacking", b: "Network level" }, { t: "Man in the middle", b: "Network level" }, { t: "Network sniffing", b: "Network level" } ] },
  { id: "d15", lec: 9, kind: "match", title: "Match the attack to its description", pairs: [
    ["Guest hopping", "Attacker penetrates another VM on the same hardware to reach the target VM"],
    ["Side channel attack", "Attacker places a malicious VM on the same physical machine as the victim"],
    ["Cookie poisoning", "Unauthorised access obtained by modifying the contents of a cookie"],
    ["Cloud malware injection", "A malicious VM or service implementation is injected into the cloud"],
    ["Data remanence", "Residual representation of data after it was nominally erased"],
    ["Domain hijacking", "Changing the name of a domain without the owner's permission"],
    ["Network sniffing", "Capturing unencrypted data as it travels over the network"] ] }
];
M.blanks = [
  { id: "b1", lec: 1, title: "Cloud computing basics", text: "Cloud computing delivers on-demand computing resources over the {{Internet}}. The three traits of a cloud are {{elastic}} (scales up or down quickly), {{metered}} (pay only for what you use) and {{self-service}} (no or reduced need for IT experts). The three well-known service models are {{IaaS|Infrastructure as a Service}}, {{PaaS|Platform as a Service}} and {{SaaS|Software as a Service}}. Salesforce.com in {{1999}} was the first SaaS.", bank: ["Internet", "elastic", "metered", "self-service", "IaaS", "PaaS", "SaaS", "1999", "grid", "mainframe"] },
  { id: "b2", lec: 2, title: "Service and deployment models", text: "In {{IaaS}} the provider manages the infrastructure while you manage the operating systems, middleware and applications. In {{PaaS}} you manage only the applications you develop. In {{SaaS}} the provider runs everything and users connect through a web browser. A {{private}} cloud is used exclusively by one organisation, a {{public}} cloud is shared by many tenants, and a {{hybrid}} cloud combines both. When an application runs privately until demand spikes and then uses the public cloud, this is called {{cloudbursting}}." },
  { id: "b3", lec: 2, title: "Virtualization", text: "Virtualization turns a single physical resource into multiple {{virtual}} ones. A {{hypervisor}} (also called a virtual machine monitor) creates and runs virtual machines. A Type 1 hypervisor {{replaces}} the host operating system, while a Type 2 hypervisor runs as an {{application}} on top of the OS. Virtual Desktop Infrastructure streams desktops running in VMs to users, and {{NFV|Network Function Virtualization}} moves functions such as firewalls and IDS into the cloud. A {{container}} shares the host OS kernel and has less overhead and a faster start-up time than a virtual machine." },
  { id: "b4", lec: 4, title: "Virtual machine management", text: "A {{template}} is a master copy of a virtual machine, whereas {{cloning}} creates an exact copy of the original. A {{snapshot}} lets you back out of a patch or upgrade if problems occur and records the settings, disk and optional {{memory}} state. {{Live migration}} moves a running VM between hosts. An {{OVF}} export creates a directory of files, and an {{OVA}} is a single zip file of that directory. Virtualization reduces the data-centre footprint and lowers the total cost of {{ownership|TCO}}." },
  { id: "b5", lec: 5, title: "Software Defined Networking", text: "In traditional networks the {{control}} plane and the {{data}} plane are vertically integrated in one box. SDN separates them: network intelligence is logically {{centralised|centralized}} in the {{controller}}, and the switches only forward packets. The standard {{southbound}} API between controller and switch is {{OpenFlow}}, which uses TCP port {{6653|6633}}. A packet with no matching flow entry is sent to the controller in {{reactive}} flow insertion, while {{proactive}} insertion installs flows before packets arrive, giving fast forwarding. {{Mininet}} is an emulator used to test SDN." },
  { id: "b6", lec: 7, title: "High availability", text: "A system with {{99.9%|99.9}} uptime is down only 0.1% of the time, about {{8.76}} hours per year. The number of {{nines}} indicates the degree of high availability. The elements of high availability are {{redundancy}}, {{monitoring}} and {{failover}}. The load balancer uses health {{probes}} to detect component failure. A {{hot}} DR site is ready within hours, a {{warm}} site is partially configured, and a {{cold}} site is an empty data centre that can take weeks to activate. The recommendation is to start with {{two|2}} Availability Zones per region." },
  { id: "b7", lec: 3, title: "Designing a cloud environment", text: "A VPC is defined with CIDR notation, for example 10.0.0.0/16, which covers all addresses from 10.0.0.0 to {{10.0.255.255}}. Every step the CIDR range increases cuts the number of IPs in {{half}}. In every subnet the first {{four|4}} and last {{one|1}} IP addresses are reserved by AWS. {{Public}} subnets have a route to an Internet gateway, while {{private}} subnets are not directly reachable from the Internet and typically use a NAT, proxy or bastion host (a jump box) for outbound access. Large organisations with many IT teams or high workload isolation needs should choose the {{multi-account}} pattern." },
  { id: "b8", lec: 9, title: "Cloud security", text: "Most cloud security problems stem from the consumer's loss of {{control}}, lack of {{trust}} mechanisms and {{multi-tenancy}}. {{Data remanence}} is the residual representation of data that was nominally erased. In the {{guest hopping}} attack an attacker penetrates one VM to reach another on the same hardware. In a {{side channel}} attack a malicious VM is placed on the same physical machine as the victim. {{Cookie poisoning}} gains access by modifying a cookie, and a {{man in the middle}} attack is possible when SSL is not properly configured." }
];

/* load balancing and multitenancy (lecture 6) */
M.dnd.push(
  { id: "d16", lec: 6, kind: "match", title: "Load-balancing algorithms", pairs: [
    ["Round robin", "Requests rotate through the servers so each handles about the same number"],
    ["Weighted round robin", "Higher-capacity servers receive proportionally more requests"],
    ["Sticky session", "A client stays on the same server for the whole session (cookie or IP)"],
    ["Least connections", "The server with the fewest active connections gets the next request"],
    ["IP hash", "A hash of the client IP selects the server so a dropped connection can return to it"] ] },
  { id: "d17", lec: 6, kind: "sort", title: "Layer 4 or Layer 7 load balancing?", buckets: ["Layer 4 (transport)", "Layer 7 (application)"], items: [
    { t: "Decides on source and destination IP and port", b: "Layer 4 (transport)" }, { t: "Requires less computation", b: "Layer 4 (transport)" }, { t: "No packet content inspection", b: "Layer 4 (transport)" },
    { t: "Routes on URL, HTTP headers or cookies", b: "Layer 7 (application)" }, { t: "Can compress, encrypt and manipulate content", b: "Layer 7 (application)" }, { t: "Monitors application health", b: "Layer 7 (application)" }, { t: "Supports SSL termination decisions with application awareness", b: "Layer 7 (application)" } ] },
  { id: "d18", lec: 6, kind: "sort", title: "Hardware or software load balancer?", buckets: ["Hardware", "Software"], items: [
    { t: "Physical appliance with proprietary firmware", b: "Hardware" }, { t: "Hits a fixed connection limit and refuses connections", b: "Hardware" }, { t: "Needs specialist staff and costly maintenance", b: "Hardware" },
    { t: "Scales by adding more instances", b: "Software" }, { t: "Available as a service (LBaaS)", b: "Software" }, { t: "Runs on standard commodity devices", b: "Software" }, { t: "Requires ongoing upgrade and configuration effort", b: "Software" } ] },
  { id: "d19", lec: 6, kind: "sort", title: "Load balancing vs clustering", buckets: ["Load balancing", "Clustering"], items: [
    { t: "Servers are not aware of each other", b: "Load balancing" }, { t: "Heterogeneous servers can be balanced", b: "Load balancing" },
    { t: "Servers work together towards a common purpose", b: "Clustering" }, { t: "Done among homogeneous servers", b: "Clustering" }, { t: "Boosts capacity and availability", b: "Clustering" } ] },
  { id: "d20", lec: 6, kind: "match", title: "Multitenancy terms", pairs: [
    ["Multi-tenancy", "A single instance of a resource serves multiple consumers"],
    ["Single-tenancy", "Each consumer has a separate instance of the IT resource"],
    ["Tenant isolation", "Tenants cannot access data or configuration they do not own"],
    ["Usage isolation", "One tenant's behaviour does not affect the others"],
    ["SSL termination", "Decrypting SSL traffic at the load balancer instead of at the servers"] ] }
);
M.blanks.push(
  { id: "b9", lec: 6, title: "Multitenancy and load balancing", text: "In {{multi-tenancy|multitenancy}} a single instance of an IT resource serves multiple consumers, whereas in {{single-tenancy|single tenancy}} each consumer has a separate instance. Load balancing distributes a workload across multiple {{servers|workers}}. The {{round robin}} algorithm rotates requests across servers, while {{least connections}} gives the next request to the server handling the fewest requests. A {{sticky session}} links a client to one server for the whole session. {{SSL termination|SSL offload}} decrypts traffic at the load balancer. Load balancing in the cloud is normally done at Layer {{4|four}} or Layer {{7|seven}}, and a centralised algorithm is a {{single point of failure}}." }
);
