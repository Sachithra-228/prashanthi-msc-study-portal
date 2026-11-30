/* IT5130 Cloud Computing – lecture notes (from the lecturer's slides, Ms. Shashika Lokuliyana, SLIIT).
   Lecture 10 is a supplementary note for essay topics that the past papers ask but the slides barely cover. */
DATA.mod("IT5130").lectures = [
{
  id: 1, pdf: "pdfs/it5130/lectures/lecture-01.pdf", pages: 31,
  title: "Introduction to Cloud Computing",
  desc: "What cloud computing is, its traits, benefits and risks, the service models, a short history, IaaS basics, pricing, SLAs and migration.",
  sections: [
    { h: "What cloud computing is", items: [
      "<b>On-demand computing resources delivered over the Internet.</b> A service you traditionally ran locally (on-premises) is now performed remotely (off-premises).",
      "<b>VMware:</b> an approach to computing that leverages the efficient pooling of an on-demand, self-managed, virtual infrastructure.",
      "To understand it, be able to answer: where are my applications running, where is my data stored, and who am I paying for those services?"
    ]},
    { h: "Traits of a cloud", items: [
      "<b>Elastic</b> – scales up or down quickly.", "<b>Metered</b> – pay only for what you use.", "<b>Self-service</b> – no (or reduced) need for IT experts to provision."
    ]},
    { h: "Benefits", items: [
      "Fast access to the resources or applications you need; deploy what you need yourself.", "Pay only for what you use; <b>no capital expenditure</b> to get started; potential to lower costs.",
      "Potential to eliminate the need for local IT staff to maintain infrastructure, so IT staff can focus on the business."
    ]},
    { h: "Risks", items: [
      "Placing your <b>trust in the cloud provider</b>.", "Potential for <b>data loss</b> and for <b>slow access</b> to your data.", "Legal and regulatory questions.", "Potential loss of customisation and <b>unknown costs</b>."
    ]},
    { h: "Many forms: service models and history", items: [
      "<b>IaaS, PaaS, SaaS</b> and “everything as a service” (?aaS).",
      "Cloud has been called centralised computing, grid computing, distributed computing, on-demand computing, hosting and application service provider (ASP).",
      "<b>Timeline:</b> 1950–60s mainframes with dumb terminals · 1970 first virtual machine · 1990s VPNs, the Internet · <b>1999 Salesforce.com, the first SaaS</b> · 2006 Amazon launches EC2 (IaaS) and Google Docs · 2008 Microsoft Azure announced · 2013 Google Compute Engine generally available."
    ]},
    { h: "IaaS in more detail", items: [
      "<b>Virtualization</b> is the logical division of physical computing resources (server/compute, storage, network). It started in the 1960s on mainframes and was popularised in enterprise data centres by VMware ESX Server in 2001.",
      "A <b>virtual machine</b> is a software-based instance of a physical server running on a <b>hypervisor</b>; the guest OS sees emulated hardware. Guests run on a virtual host that provides the physical resources.",
      "A <b>container</b> is OS-level virtualization where the OS kernel provides isolated user spaces for specific applications. Containers have less overhead and faster start-up than VMs, can run inside a VM and were popularised by Docker.",
      "<b>Virtualization vs private cloud:</b> virtualization (required for cloud) gives abstraction of the infrastructure, resource sharing and pooling, load balancing, high availability, portability and cloning. A private cloud adds elasticity/scalability, secure multi-tenancy, a self-service portal, an application catalogue, chargeback/showback and the ability to burst to a hybrid cloud."
    ]},
    { h: "IaaS pricing, SLA and moving to the cloud", items: [
      "Ideally utility pricing (pay for what you use). Models can get complex: <b>on-demand, spot instances, reserved instances, dedicated hosts</b>.",
      "<b>SLA:</b> defines the performance and availability the provider will deliver and what they will do if they cannot (for example the Amazon EC2 SLA).",
      "<b>Before migrating:</b> costs of using the cloud; security, availability and performance; migrate versus rebuild; enterprise-grade functionality; tools that can help. “Greenfield” deployments are not common."
    ]}
  ],
  terms: [
    ["Cloud computing", "On-demand computing resources delivered over the Internet (off-premises)."], ["Elastic", "Scales up or down quickly."], ["Metered", "Pay only for what you use."], ["Self-service", "Users provision resources themselves without IT experts."],
    ["Virtualization", "The logical division of physical computing resources."], ["Hypervisor", "Software that creates and runs virtual machines on a host."], ["Container", "OS-level virtualization with isolated user spaces sharing the kernel."],
    ["SLA", "Service level agreement: promised performance and availability and the remedy if missed."], ["Spot instance", "Spare capacity sold at a dynamic, usually lower price."], ["Reserved instance", "Capacity committed for a term at a lower price."],
    ["Greenfield deployment", "Building a new environment in the cloud from scratch."]
  ]
},
{
  id: 2, pdf: "pdfs/it5130/lectures/lecture-02.pdf", pages: 35,
  title: "Cloud Computing and Virtualization",
  desc: "Service models and examples, deployment models (private, public, hybrid), the types of virtualization and how they relate to cloud and data centres.",
  sections: [
    { h: "Infrastructure as a Service (IaaS)", items: [
      "An instant computing infrastructure, provisioned and managed over the Internet. <b>Pay only for what you use</b>; avoid buying and managing physical servers and data-centre infrastructure.",
      "Each resource is a separate service component rented for as long as needed. The provider manages the infrastructure; <b>you manage the OS, middleware and applications</b>.",
      "Examples: AWS (IaaS and PaaS), Microsoft Azure, DigitalOcean, Rackspace OpenCloud, Oracle, Google Compute Engine, IBM SmartCloud, Alibaba Cloud."
    ]},
    { h: "Platform as a Service (PaaS)", items: [
      "A complete <b>development and deployment environment</b> in the cloud: infrastructure plus middleware, development tools, BI services and database management.",
      "You avoid buying and managing licences, the underlying application infrastructure, middleware and container orchestrators such as Kubernetes. <b>You manage the applications you develop; the provider manages the rest.</b>",
      "Examples: Google App Engine, OpenShift, Elastic Kubernetes Service (AWS)."
    ]},
    { h: "Software as a Service (SaaS)", items: [
      "A complete software solution purchased pay-as-you-go from a cloud service provider (CSP). You rent the use of an application and users connect over the Internet, usually with a web browser.",
      "All the infrastructure, middleware, app software and data are in the CSP's data centre; the CSP manages hardware and software and, with the right agreement, availability and security. Quick to start with minimal upfront cost.",
      "Examples: JIRA, Dropbox, Adobe, Office 365, CRM and ERP applications."
    ]},
    { h: "Deployment models", items: [
      "<b>Private cloud:</b> resources used exclusively by one organisation, on-site or hosted by a third party, always on a private network with dedicated hardware and software. The organisation manages and maintains it. Used by government agencies and financial institutions. <i>Advantages:</i> flexibility, improved security and control, high scalability. Example: SLT private cloud.",
      "<b>Public cloud:</b> owned and operated by a third-party provider and delivered over the Internet; clients share hardware, storage and network with other “tenants”. <i>Advantages:</i> lower costs, no maintenance, near-unlimited scalability, high reliability. Example: AWS.",
      "<b>Hybrid cloud:</b> combines on-premises or private clouds with public clouds; data and applications move between them. Public cloud for high-volume, lower-security needs (web mail), private for sensitive, business-critical work. <b>Cloudbursting:</b> run privately until a demand spike, then burst into the public cloud. <i>Advantages:</i> control, flexibility, cost-effectiveness, ease (gradual migration)."
    ]},
    { h: "Virtualization", items: [
      "Single physical resource to multiple virtual ones. Evolution: server virtualization (mainframes), storage/memory virtualization (virtual memory), network virtualization (VLAN), service virtualization (Java Virtual Machine).",
      "<b>Benefits:</b> lower capex and opex, higher utilisation, faster provisioning, flexibility. Server virtualization began with IBM CP-67 (mid-1960s); revived in the 2000s to cut Capex and Opex.",
      "<b>Server virtualization:</b> virtual machines (a virtual environment that simulates a physical one) and hypervisors (the interface that coordinates VMs). One hypervisor type <b>replaces the OS</b>; another <b>runs as an application on top of the OS</b>. If one VM has a problem others are unaffected.",
      "<b>Desktop virtualization:</b> VDI runs multiple desktops in VMs and streams them to users.",
      "<b>Network virtualization:</b> <b>SDN</b> virtualizes the control plane; <b>NFV</b> virtualizes network functions (firewall, IDS, proxy).",
      "<b>Storage virtualization:</b> LVM, RAID and SAN; host-based, array-based and network-based; file-based and block-based."
    ]},
    { h: "Virtual machines, containers, para-virtualization", items: [
      "<b>VMs vs containers:</b> a VM carries a full guest OS on a hypervisor; a container shares the host kernel, so it is lighter and starts faster. <b>Docker</b> is a platform that runs applications; a container is the run-time instance of a Docker image.",
      "<b>Full vs para-virtualization:</b> full virtualization emulates the hardware so an unmodified guest OS runs; para-virtualization has a modified guest OS that cooperates with the hypervisor for better performance."
    ]},
    { h: "Virtualization and cloud data centres", items: [
      "Applications (web servers, mail servers) can move into the cloud and run as VMs. Moving a whole data centre is complicated because data centres also run <b>network functions (NFs)</b> such as IDS, proxy and firewall.",
      "<b>NFV</b> moves NFs into the cloud as virtualized entities; because NFs are implemented as chains, the entire chain must be moved."
    ]}
  ],
  terms: [
    ["IaaS", "Rent virtualised infrastructure; you manage OS, middleware and apps."], ["PaaS", "Development and deployment environment in the cloud; you manage your applications."], ["SaaS", "Complete application rented over the Internet."],
    ["Private cloud", "Cloud dedicated to one organisation on a private network."], ["Public cloud", "Provider-owned, shared among tenants over the Internet."], ["Hybrid cloud", "Private and public clouds combined, with data/apps moving between them."],
    ["Cloudbursting", "Running privately until a spike, then using public cloud capacity."], ["Hypervisor", "Interface that coordinates VMs (replaces the OS or runs on top of it)."], ["VDI", "Virtual Desktop Infrastructure: desktops in VMs streamed to users."],
    ["SDN", "Software Defined Networking: virtualizes the control plane."], ["NFV", "Network Function Virtualization: runs firewalls, IDS and proxies as virtual functions."], ["Para-virtualization", "Guest OS is modified to cooperate with the hypervisor."]
  ]
},
{
  id: 3, pdf: "pdfs/it5130/lectures/lecture-03.pdf", pages: 52,
  title: "Designing a Cloud Environment",
  desc: "Choosing a region, availability zones, VPC design patterns, CIDR and subnets, controlling VPC traffic and a walk-through of launching an EC2 instance.",
  sections: [
    { h: "Cloud market snapshot", items: [
      "Q1 2021 worldwide cloud infrastructure spend grew 35% to US$41.8 billion. The top three providers took 58%: <b>AWS 32%, Microsoft Azure 19%, Google Cloud 7%</b>.",
      "Equivalent services: virtual servers (EC2 / Azure VMs / Compute Engine), PaaS (Elastic Beanstalk / Cloud Services / App Engine), serverless (Lambda / Azure Functions / Cloud Functions), Kubernetes (EKS / AKS / GKE), object storage (S3 / Blob / Cloud Storage), archive (Glacier), CDN (CloudFront / Cloud CDN), data warehouse (Redshift / BigQuery)."
    ]},
    { h: "Choosing a region – factors", items: [
      "<b>Data sovereignty and compliance:</b> does the region meet data-security laws, may customer data legally exist outside the country, can governance requirements be met?",
      "<b>Proximity:</b> how close to users or data centres (New York → US East N. Virginia; Netherlands → EU Ireland/Frankfurt; Philippines → Asia Pacific Singapore). Two equidistant regions? Choose the lower cost.",
      "<b>Services and features:</b> not all are available in all regions; new services launch in a few regions first; missing services can be used with higher latency.",
      "<b>Cost:</b> prices vary by region; some services charge for data transfer out of the original region; is replicating across regions cost-effective?"
    ]},
    { h: "Launching an EC2 instance (demo walk-through)", items: [
      "AWS console steps: <b>1 Choose an AMI</b> (a template with OS, application server and applications) → <b>2 Choose instance type</b> → <b>3 Configure instance</b> → <b>4 Add storage</b> → <b>5 Add tags</b> → <b>6 Configure security group</b> → <b>7 Review</b> and choose or create a <b>key pair</b> (the private key is used to SSH into a Linux instance).",
      "Billing for the instance starts when it is running and continues until you stop or terminate it. Set <b>billing alerts</b> and use the free tier for practice."
    ]},
    { h: "Availability zones", items: [
      "<b>Recommendation: start with two availability zones (AZs) per region.</b> Best practice: if resources in one AZ become unreachable the application must not fail. More than two AZs is usually not cost-effective for HA.",
      "A typical design: an Internet gateway, an <b>elastic load balancer</b> across web servers in two AZs (public subnets); algorithms include <b>round robin and weighted distribution</b>. If AZ 1 fails all traffic goes to AZ 2; <b>auto scaling</b> handles sudden traffic growth.",
      "<b>Scenarios:</b> heavy EC2 Spot use → two or more AZs for more price options; MySQL, SQL Server, Oracle → two AZs for active/passive; Cassandra or MongoDB → two or more AZs for extremely high availability."
    ]},
    { h: "Virtual Private Cloud (VPC) patterns", items: [
      "<b>One VPC</b> suits limited cases: high-performance computing, identity management, or small single applications run by a very small team.",
      "<b>Multi-VPC pattern:</b> one AWS account, two or more VPCs (shared services, development, test, production). Best for a single team or single organisation (for example a managed service provider) – easier to maintain standards and manage access.",
      "<b>Multi-account pattern:</b> two or more AWS accounts, one VPC per account. Best for <b>large organisations with several IT teams, medium organisations expecting rapid growth, or when high workload isolation is required</b> (more secure). Governance may require isolation regardless of size.",
      "<b>Choosing:</b> single IT team → multi-VPC; large organisation with many IT teams → multi-account; high isolation → multi-account."
    ]},
    { h: "VPC IP addresses, CIDR and subnets", items: [
      "CIDR notation gives an IP range, e.g. <b>10.0.0.0/16 = 10.0.0.0 to 10.0.255.255</b>. AWS VPCs allow /16 to /28. <b>Each step in CIDR halves the addresses:</b> /16 = 65,536, /17 = 32,768, /18 = 16,384, /19 = 8,192, /20 = 4,096, /21 = 2,048, /22 = 1,024, /23 = 512, /24 = 256, /25 = 128, /26 = 64, /27 = 32, /28 = 16.",
      "<b>Subnets</b> are partitions of the network by CIDR range; <b>in every subnet the first four and the last IP address are reserved by AWS</b> (a /24 gives 251 usable).",
      "<b>Public subnets</b> (services needing Internet access) have a route-table entry to an Internet gateway. <b>Private subnets</b> have no such route, are not directly reachable, and use a jump box (NAT/proxy/bastion) for restricted outbound-only access.",
      "<b>Recommendations:</b> start with one public and one private subnet per AZ; allocate far more IPs to private than public subnets; prefer larger subnets (/24 and larger) – simpler placement and less likely to waste or run out of IPs.",
      "<b>Which subnet?</b> Data stores, batch processing and back-end instances → private; web application instances → public or private."
    ]},
    { h: "Controlling VPC traffic", items: [
      "Tools: <b>route tables, security groups, network ACLs and Internet gateways</b>."
    ]}
  ],
  terms: [
    ["Region", "A geographic area containing multiple availability zones."], ["Availability zone", "An isolated location within a region; use at least two."], ["AMI", "Amazon Machine Image: a template with OS, application server and applications."],
    ["VPC", "Virtual Private Cloud: your logically isolated network in the cloud."], ["CIDR", "Notation giving an IP range, e.g. 10.0.0.0/16."], ["Subnet", "A partition of a VPC by CIDR range."], ["Public subnet", "Subnet with a route to an Internet gateway."],
    ["Private subnet", "Subnet with no direct Internet route; uses NAT or bastion for outbound access."], ["Multi-account pattern", "One VPC per AWS account; for large organisations and strong isolation."], ["Security group", "Virtual firewall controlling traffic to instances."],
    ["Data sovereignty", "Data is subject to the laws of the country where it is stored."]
  ]
},
{
  id: 4, pdf: "pdfs/it5130/lectures/lecture-04.pdf", pages: 15,
  title: "Virtualization and VM Management",
  desc: "Why virtualize, the virtualization timeline, VM architecture and the management of VMs: create, modify, snapshot, migrate and package as vApps.",
  sections: [
    { h: "Definitions", items: [
      "<b>Virtualization:</b> creating a virtual version of a computer resource – CPU, operating system, storage and network.",
      "<b>Virtual machine:</b> an emulation of a computer system (CPU, RAM, disk). Each VM has its <b>own kernel, OS and supporting libraries</b>; it behaves like a PC but everything is virtualized.",
      "<b>Hypervisor (VMM):</b> software, firmware or hardware that creates and runs virtual machines.",
      "Layered architecture: physical server layer → virtualization layer (VMM/hypervisor) → guest OS → workloads."
    ]},
    { h: "Why virtualization", items: [
      "More agile, dynamic provisioning and <b>faster server provisioning</b>; reduced data-centre footprint; <b>high server utilisation</b>; low <b>total cost of ownership (TCO)</b>; more flexibility in demand/supply of resources; reduced vendor lock-in.",
      "<b>Cloud view of capacity:</b> in a non-cloud view allocated capacity is a forecast – under-supply loses business, over-supply wastes capacity and is a barrier to innovation. In a cloud view capacity follows the actual load: no under-supply, reduced over-supply and lower initial investment."
    ]},
    { h: "Timeline", items: [
      "1960s–70s first VMs by IBM · 1990s x86 becomes the prominent server platform · <b>1999 VMware</b> first commercial product to virtualize x86 · <b>2006 AMD-V and Intel VT</b> build virtualization into CPUs."
    ]},
    { h: "VM management operations", items: [
      "<b>Create:</b> new VMs, from templates, or by cloning. A <b>template</b> is a master copy (guest OS, applications, configuration); <b>cloning</b> makes an exact copy. Formats include .vdi, .iso, .ova.",
      "<b>Modify:</b> change VM definition (number of CPUs, RAM, system-disk size); change the VM (join a domain, service packs, patches, install or upgrade applications); change how VMs behave with users (user and group assignments, policies, virtual applications).",
      "<b>Snapshots</b> let you back out of a patch or upgrade if problems occur. A snapshot holds the <b>settings state</b> (.nvram and .vmx and power state), the <b>disk state</b> and optionally the <b>memory state</b>.",
      "<b>Migration:</b> off-line migration, <b>live migration</b>, fault-tolerant migration, load-balancing migration and energy-efficient migration.",
      "<b>vApps:</b> a collection of pre-configured VMs that combine applications with the OS they need, bundled into a single file. <b>OVF</b> (Open Virtualization Format) is a collection of VM files with an XML descriptor and the VMDK disks; <b>OVA</b> is a single zip file of all files in the OVF directory (portable format from XenSource)."
    ]}
  ],
  terms: [
    ["Virtual machine", "Emulation of a computer with its own kernel, OS and libraries."], ["Hypervisor (VMM)", "Creates and runs virtual machines."], ["TCO", "Total cost of ownership."], ["Template", "A master copy of a VM including guest OS, applications and configuration."],
    ["Clone", "An exact copy of an existing VM."], ["Snapshot", "Saved settings, disk and optional memory state used to roll back."], ["Live migration", "Moving a running VM to another host."], ["vApp", "Group of pre-configured VMs bundled with the applications they need."],
    ["OVF", "Open Virtualization Format: directory of VM files plus an XML descriptor."], ["OVA", "Single zip file of an OVF directory."]
  ]
},
{
  id: 5, pdf: "pdfs/it5130/lectures/lecture-05.pdf", pages: 44,
  title: "Introduction to SDN",
  desc: "Why traditional networks limit cloud data centres, control plane versus data plane, SDN architecture, OpenFlow, flow tables, reactive and proactive forwarding and Mininet.",
  sections: [
    { h: "The problem SDN solves", items: [
      "Cloud data centres need to decide <b>where</b> to place VMs, which <b>paths</b> to use, <b>when</b> (QoS/SLA), <b>what</b> to run, how to <b>scale</b>, how to <b>load balance</b> and how to update network configuration quickly.",
      "<b>Traditional networks</b> have many vendor middle boxes speaking protocols (BGP, OSPF, MPLS) and vendor-specific CLIs that only a few specialists understand – slow, manual changes.",
      "<b>Why SDN:</b> custom traffic engineering, accounting, consolidation (DC + WAN + LAN), NFV, consistent network policies, automatic network management, zero-touch fast provisioning. “DevOps to NetOps”: programming technologies (Python, REST, OpenStack, NETCONF/YANG, OpenFlow) married to operations."
    ]},
    { h: "Control plane vs data plane", items: [
      "<b>Control plane:</b> the functions that control the network's behaviour – which path, which port, drop or not. Typically <b>software</b> (routing protocols, firewall code).",
      "<b>Data plane:</b> the functions that actually <b>forward or drop packets</b>. Typically <b>hardware</b>.",
      "In traditional equipment they are <b>vertically integrated</b> (the mainframe mindset) – complex, closed, proprietary; innovation only with access to the router box. <b>SDN separates the control plane from the data plane.</b>"
    ]},
    { h: "SDN concepts and architecture", items: [
      "Separate hardware from software, standardise the interfaces, give each layer an abstraction. Network intelligence and state are <b>logically centralised</b>; the infrastructure is abstracted from applications; control software runs on general-purpose (commodity) hardware; the data plane is programmable from a central entity.",
      "<b>Three layers:</b> applications (firewall, virtual network, load balancer) → <b>northbound API</b> (not standardised) → <b>SDN controller</b> (Floodlight, NOX, POX, Ryu, OpenDaylight) → <b>southbound API (OpenFlow)</b> → switches/routers doing simple forwarding.",
      "An architecture to control not only a device but the <b>entire network</b>; similar to a network management system but more powerful."
    ]},
    { h: "OpenFlow", items: [
      "<b>Southbound API standardised for Ethernet/IP/TCP.</b> Components: the <b>OpenFlow controller</b> (packet match, instruction and action set, pipeline processing) and the <b>OpenFlow switch</b> (secure channel and flow table).",
      "Control messages run over <b>TCP; controllers listen on port 6633/6653</b> (6653 official IANA port since 2013). Message header fields: <b>version, type, message length, transaction ID (xid)</b>, then payload.",
      "<b>Flow table entry:</b> match fields (L1–L4 header information), counters, actions (forward to port(s), encapsulate and send to controller, drop, send to normal pipeline, modify fields), priority and timeout, cookie. A wildcard (*) means “does not matter”. Match fields: OpenFlow 1.0 = 12 tuples, 1.1 = 15, 1.3 = 40.",
      "<b>Reactive flow insertion:</b> a non-matching packet goes to the controller, which acquires the route and inserts a flow. Always queries the controller → slower, but reflects current traffic.",
      "<b>Proactive flow insertion:</b> flows are pre-installed before packets arrive → fast forwarding, but cannot reflect the current traffic status.",
      "<b>Controllers:</b> NOX (C++), POX (Python), Floodlight, Ryu (Python), OpenDaylight (ODL). Switches: Open vSwitch."
    ]},
    { h: "Mininet and industry", items: [
      "<b>Mininet:</b> an SDN emulator that creates a realistic virtual network on a single machine, running real kernel, switch and application code. CLI for interactive commands, API for automation. Hosts are OS-level processes; switches are software switches (Open vSwitch).",
      "Early adopters: AT&T, Microsoft, Telefonica, Google, Amazon, Facebook. Initiatives: OpenDaylight, OpenStack Neutron, ETSI NFV."
    ]}
  ],
  terms: [
    ["Control plane", "Software that decides how packets are handled (paths, ports, drops)."], ["Data plane", "Hardware that forwards or drops packets."], ["SDN", "Architecture separating the control plane from the data plane with a logically centralised controller."],
    ["OpenFlow", "Standard southbound protocol between SDN controller and switches."], ["Southbound API", "Controller-to-switch interface (OpenFlow)."], ["Northbound API", "Controller-to-application interface; not yet standardised."],
    ["Flow table", "Table of match fields, counters and actions in a switch."], ["Reactive flow insertion", "Flow fetched from the controller when a packet does not match."], ["Proactive flow insertion", "Flows installed in advance by the controller."],
    ["Mininet", "Emulator for creating virtual SDN networks on one machine."], ["NFV", "Running network functions as virtualized software."]
  ]
},
{
  id: 6, pdf: "pdfs/it5130/lectures/lecture-06.pdf", pages: 51,
  title: "Multitenancy and Load Balancing",
  desc: "Single versus multi tenancy, tenant isolation, load balancing process and layers, hardware versus software balancers, algorithms, challenges and commercial products.",
  sections: [
    { h: "Multitenancy", items: [
      "Enables multiple users (tenants) to <b>share the same application or resource</b> (cloud platforms and services), each with a dedicated instance of software and a customised view. <b>Tenant isolation</b> ensures tenants cannot access data and configuration they do not own.",
      "<b>Single-tenant:</b> each cloud consumer has a separate IT resource instance. <b>Multi-tenant:</b> a single instance of an IT resource (for example a cloud storage device) serves multiple consumers.",
      "<b>Characteristics:</b> usage isolation (one tenant's behaviour does not affect others), data security (separate procedures per tenant), recovery (backup and restore), scalability (more usage by existing tenants and more tenants), data-tier isolation (databases, tables and schemas isolated or shared).",
      "<b>Multitenancy vs virtualization:</b> multitenancy is a dedicated consumer instance of software; virtualization is the abstraction of physical resources."
    ]},
    { h: "Load balancing – what and why", items: [
      "Distributing a workload across multiple workers (for example a server pool in the cloud) using a software or hardware load balancer. Improves resource utilisation, efficiency and response time.",
      "<b>Why:</b> high-performance applications, sudden workload spikes, scalability and improved availability."
    ]},
    { h: "Load balancing process", items: [
      "A client's request reaches the load balancer, which routes it to a server in the server group (farm) according to the algorithm; the server responds via the load balancer; the balancer matches the response to the client; the process repeats until the session ends.",
      "Where applicable the balancer does <b>SSL offload</b> (decrypting data so servers do not have to).",
      "<b>Vs clustering:</b> a cluster is a group of servers that are aware of each other and work together (always homogeneous; boosts capacity and availability). With load balancing, servers are not aware of each other, may be heterogeneous and simply react to the same command.",
      "<b>Vs reverse proxy:</b> a reverse proxy accepts a client request, forwards it to a server that can fulfil it and returns the response – the “public face” of a site, usable even with one web server. A load balancer distributes requests across a group of servers."
    ]},
    { h: "Layers and SSL termination", items: [
      "<b>Layer 4</b> (transport): decisions based on source/destination IP and port without inspecting packets; the balancer rewrites addresses. Needs less computation; the advantage is now negligible.",
      "<b>Layer 7</b> (application): application-aware (HTTP); routes on URL, data type, cookies and headers; can compress, encrypt and manipulate content; monitors application health. More expensive than Layer 4 but can be more efficient overall.",
      "<b>SSL termination:</b> SSL-encrypted traffic is decrypted at the load balancer, speeding decryption and reducing the burden on back-end servers (decryption is CPU intensive)."
    ]},
    { h: "Hardware vs software load balancers", items: [
      "<b>Hardware:</b> physical appliance, proprietary firmware, directs traffic by connections or processor utilisation. <i>Pros:</i> fast throughput on specialised processors, fixed cost, rich features (Kerberos, SSL acceleration). <i>Cons:</i> needs more staff and expertise, cannot scale beyond set limits (connections refused until more machines are bought), higher purchase and maintenance cost, over-provisioning, less flexible.",
      "<b>Software:</b> easy to set up, flexible, cost-effective, runs on standard devices; available as installable software or as a cloud service (<b>Load Balancer as a Service, LBaaS</b>). <i>Pros:</i> scale by adding instances, cheaper, cloud and hybrid options. <i>Cons:</i> ongoing costs for upgrades and the effort to configure and manage."
    ]},
    { h: "Load balancing algorithms", items: [
      "Classified by weight, nature (reactive/proactive), trait (scheduling/allocation), state (<b>static/dynamic</b>), functionality (hardware/elastic) and technique. Weighted algorithms give more traffic to higher-capacity servers; non-weighted assume equal capacity (faster but cannot optimise capacity).",
      "<b>Round robin:</b> requests go to servers in rotation, so each handles about the same number of connections.",
      "<b>Weighted round robin:</b> each server has a weight, usually matching its capacity; weight 2 gets double the requests of weight 1.",
      "<b>Sticky session (session persistence):</b> links a client to one server for the whole session using a cookie or IP; improves user experience and optimises network resources.",
      "<b>Least connections:</b> the server with the fewest active connections gets the next request (assumes requests create equal load).",
      "<b>IP hash:</b> a hash of the client IP selects the server, so a dropped connection can be re-established with the same server.",
      "<b>Static:</b> traffic divided in advance without regard to current system state; needs knowledge of server resources. <b>Dynamic:</b> finds the lightest server using the current system state; needs real-time communication, which adds traffic."
    ]},
    { h: "Challenges and commercial balancers", items: [
      "<b>Challenges:</b> VM migration (migration time affects performance; attack risk), spatially distributed nodes (bandwidth, distance, speed), <b>single point of failure</b> in centralised algorithms (design distributed ones), algorithm complexity (keep simple), and small data centres (cheaper, less energy) needing adequate response times.",
      "<b>AWS Elastic Load Balancing:</b> <b>Application</b> (Layer 7, HTTP/HTTPS, HTTP/2, WebSockets, SSL offload, sticky sessions, path-based routing, WAF), <b>Classic</b> (Layer 4 TCP) and <b>Network</b> (performance-oriented TCP/UDP/TLS, Layer 4). Default metrics: latency, request summary, connection counts, bytes. Others: Google Cloud Load Balancing (global, one IP, autoscaling, 1 million+ requests per second), Azure Load Balancer, Rackspace, Linode NodeBalancers."
    ]}
  ],
  terms: [
    ["Multitenancy", "One instance of a resource or application serving multiple tenants with isolation."], ["Tenant isolation", "Tenants cannot access data or configuration they do not own."], ["Load balancing", "Distributing workload across multiple servers."],
    ["SSL offload / termination", "Decrypting SSL traffic at the load balancer to relieve servers."], ["Layer 4 balancing", "Based on IP and port without inspecting the packet contents."], ["Layer 7 balancing", "Application-aware balancing using URL, headers and cookies."],
    ["Round robin", "Rotate requests evenly across servers."], ["Weighted round robin", "Rotation where higher-capacity servers get more requests."], ["Sticky session", "Keep a client on the same server for a whole session."],
    ["Least connections", "Send the next request to the server with fewest active connections."], ["IP hash", "Choose the server using a hash of the client IP."], ["LBaaS", "Load Balancer as a Service delivered from the cloud."],
    ["Reverse proxy", "Front-end server that forwards client requests to a back-end server."]
  ]
},
{
  id: 7, pdf: "pdfs/it5130/lectures/lecture-07.pdf", pages: 26,
  title: "High Availability",
  desc: "Measuring availability in nines, elements and components of HA, the HA checklist, resilient storage and network hardware, multi-AZ and multi-cloud, and hot, warm and cold disaster recovery.",
  sections: [
    { h: "Availability and its elements", items: [
      "A system with <b>99.9% uptime</b> is down only 0.1% of the time: <b>0.365 days or 8.76 hours per year</b>. The number of “nines” indicates the degree of HA; <b>five nines = 99.999%</b>.",
      "<b>Elements of HA:</b> redundancy, monitoring and failover.",
      "<b>Technical components:</b> data backup and recovery, load balancing and clustering."
    ]},
    { h: "High-availability checklist", items: [
      "<b>1 Define availability requirements:</b> identify workloads needing HA and their usage patterns; define availability metrics; combine variables to set a target <b>SLA</b> for each workload; consider the provider's SLAs (AWS, Azure).",
      "<b>2 Plan the HA architecture:</b> start with a <b>failure mode analysis (FMA)</b>; consider costs and resiliency; <b>replicate data</b>; document everything.",
      "<b>3 End-to-end testing:</b> realistic load tests until the system fails; <b>disaster-recovery exercises</b>; test health probes (the load balancer uses them to detect failure); test monitoring systems.",
      "<b>4 Deploy consistently:</b> any change can cause failure, so consider availability in the release process and <b>plan for rollback</b>.",
      "<b>5 Monitor application health:</b> probes and check functions; watch degrading health metrics; logging and auditing; watch subscription limits."
    ]},
    { h: "Hardware for HA", items: [
      "<b>Storage:</b> redundant I/O paths from servers to the storage array (server ↔ HBAs ↔ switches ↔ storage controllers ↔ disk enclosures). A host bus adapter (HBA) connects to block storage (Fibre Channel, SATA, SCSI). <b>Storage zoning</b> and <b>software multipathing</b> group redundant paths into one alias. RAID 10/5 for redundancy; redundant storage controllers.",
      "<b>Network:</b> fully redundant interconnects for cluster configurations; network bonding/teaming versus a highly available virtual IP (HAIP); dedicated switches for private interconnects; redundant hardware for a cluster database.",
      "<b>Multi-AZ database:</b> snapshot EBS volumes so the database can be recovered in the region; place slave databases in one or more AZs for failover; distributed NoSQL databases spread primary and replica nodes across AZs."
    ]},
    { h: "Disaster recovery sites", items: [
      "<b>Hot site:</b> a leased facility fully configured and ready to operate within a few hours; only the data (restored from backup) and people are missing. Supports annual tests. <b>Most expensive.</b> Problematic if the company needs proprietary or unusual hardware. Multi-cloud hot DR = parallel deployment with all servers running but traffic going to the primary; multi-cloud <b>hot HA</b> = live/live, with geo-targeted DNS or a global load balancer. Extra problems: DNS management, copying data yourself (EBS snapshots are AZ-specific), images specific to a cloud/region.",
      "<b>Warm site:</b> partially configured (HVAC and foundation infrastructure) but not the computers. <b>Most widely used</b>; cheaper than hot and up in a reasonable time. Better for proprietary hardware. Drawback: equipment must be procured and configured afterwards, no guaranteed recovery within hours, and annual tests are not usually included. Cloud: staged servers, pre-staged data and a running slave database.",
      "<b>Cold site:</b> basic environment (power, A/C, plumbing, floor), essentially an empty data centre; <b>may take weeks to activate</b>; client must supply all equipment. <b>Least expensive</b> but slowest. Often used for call centres and manufacturing plants. Cloud: staged server configuration and generally no staged data."
    ]}
  ],
  terms: [
    ["High availability", "Designing systems to stay up with minimal downtime (measured in nines)."], ["Five nines", "99.999% availability."], ["Redundancy", "Duplicate components so a failure does not stop the service."], ["Failover", "Automatic switch to a standby component."],
    ["FMA", "Failure mode analysis: identify how components can fail."], ["Health probe", "Check used by a load balancer to detect failed components."], ["Hot site", "Fully configured DR site ready within hours; most expensive."], ["Warm site", "Partially equipped DR site; most widely used."],
    ["Cold site", "Empty facility with basic environment; weeks to activate; cheapest."], ["Multipathing", "Using redundant I/O paths grouped under one device alias."], ["RAID 10/5", "Disk redundancy configurations."]
  ]
},
{
  id: 8, pdf: "pdfs/it5130/lectures/lecture-08.pdf", pages: 10,
  title: "Cloud Platforms and Industry Perspectives",
  desc: "Overview of Amazon, Microsoft Azure, open-source private cloud platforms, storage diversity and vendor lock-in, the Intercloud, energy impact, SLAs, shared responsibility and user experience.",
  sections: [
    { h: "Platform overviews", items: [
      "<b>Amazon:</b> cloud services, infrastructure strategy and service delivery. <b>Microsoft Azure:</b> services, integration with other Microsoft services and cloud strategy.",
      "<b>Open-source platforms for private clouds</b> such as OpenStack and their role in building private clouds.",
      "<b>Cloud storage diversity and vendor lock-in:</b> storage options and the challenges of moving data between vendors."
    ]},
    { h: "The Intercloud", items: [
      "Seamless <b>interoperability</b> between clouds. <b>Security is a major concern:</b> tasks cross from one administrative domain to another and sensitive information about tasks and users could be disclosed during migration. A seamless Intercloud needs a well-thought-out <b>trust model</b>."
    ]},
    { h: "Energy and ecological impact", items: [
      "Environmental considerations of large-scale data centres: energy consumption and ecological impact."
    ]},
    { h: "Service and compliance-level agreements (SLAs)", items: [
      "<b>Purpose:</b> identify and define customer needs and constraints (resources, security, timing, quality of service); provide a framework with a clear definition of <b>classes of service and costs</b>; simplify complex issues, for example the <b>boundaries of responsibility</b> between client and provider in a failure; reduce areas of conflict; encourage dialogue in disputes; eliminate unrealistic expectations."
    ]},
    { h: "Shared responsibility and user experience", items: [
      "Responsibilities are shared between the provider and the user, and the split depends on the service model.",
      "<b>NIST concerns about cloud security:</b> potential loss of control or ownership of data; data integration, privacy enforcement and encryption; <b>data remanence</b> after deprovisioning; <b>multitenant data isolation</b>; data location requirements within national borders; <b>hypervisor security</b>; audit-data integrity protection; verification of subscriber policies through provider controls; certification/accreditation requirements for a cloud service."
    ]}
  ],
  terms: [
    ["Vendor lock-in", "Difficulty moving data or applications away from one provider."], ["Intercloud", "Interoperating clouds that allow seamless task migration."], ["OpenStack", "Open-source platform for building private clouds."], ["Trust model", "Framework needed to move tasks safely across administrative domains."],
    ["Data remanence", "Data that remains after it was nominally erased."], ["Shared responsibility", "Provider and customer each secure specific layers of the stack."], ["SLA", "Defines service classes, costs and the boundaries of responsibility."]
  ]
},
{
  id: 9, pdf: "pdfs/it5130/lectures/lecture-09.pdf", pages: 32,
  title: "Cloud Security",
  desc: "Why organisations fear the cloud, the causes of cloud security problems, the taxonomy of fear, and data, application, CSP and network-level threats with their mitigations.",
  sections: [
    { h: "Why everyone is not in the cloud", items: [
      "The cloud is a <b>black box</b>: clients cannot see or control what happens inside it. Even an honest provider may have malicious system administrators who can tamper with VMs. Clouds still face traditional confidentiality, integrity, availability and privacy issues plus additional attacks.",
      "<b>Causes:</b> the consumer's <b>loss of control</b>, <b>lack of trust</b> mechanisms and <b>multi-tenancy</b>. These arise mainly in third-party management models."
    ]},
    { h: "Causes in detail", items: [
      "<b>Loss of control:</b> data, applications and resources sit with the provider; identity management, access control rules and security policies are handled by the cloud; the consumer relies on the provider for data security and privacy, availability and monitoring and repair.",
      "<b>Lack of trust:</b> trust and risk are two sides of one coin; trust is needed only in risky situations; outdated third-party management schemes make it hard to balance trust and risk.",
      "<b>Multi-tenancy:</b> tenants share a pool of resources and may have opposing goals; how to isolate them? An attacker can legitimately be on the same physical machine as the target."
    ]},
    { h: "Taxonomy of fear", items: [
      "<b>Confidentiality</b> (will sensitive data stay confidential, will the provider peek?), <b>integrity</b> (are computations correct, was data tampered with?), <b>availability</b> (DoS on the provider, provider going out of business, scaling), <b>privacy</b> (massive data mining), <b>increased attack surface</b> (communication link, phishing of provider staff), <b>auditability and forensics</b> (data outside the organisation), <b>legal and transitive trust issues</b> (who complies with regulations, subcontracted clouds)."
    ]},
    { h: "Data-related security", items: [
      "<b>Data breach</b> (confidentiality and integrity), <b>data lock-in</b> (loss of data when migrating vendors), <b>data remanence</b> (residual data after erasure), <b>data recovery</b> (back up so data can be recovered), <b>data locality</b> (in SaaS the user does not know where data is stored – solve with a secure SaaS model that gives assurance on location)."
    ]},
    { h: "Application-related security", items: [
      "<b>Cloud malware injection:</b> a malicious VM or service implementation is injected; mitigate with an integrity check of the service instance.",
      "<b>Cookie poisoning:</b> unauthorised access by modifying cookie contents; mitigate by cleaning up or encrypting cookie data.",
      "<b>Hidden field manipulation:</b> hidden web fields modified by a hacker.",
      "<b>Backdoor and debug option:</b> debug options left enabled give hackers easy access."
    ]},
    { h: "Cloud service provider security", items: [
      "<b>CSP-level attacks:</b> <b>guest hopping</b> (penetrate one VM to reach another on the same hardware), <b>SQL injection</b>, <b>malicious insider</b>, <b>side channel attack</b> (a malicious VM on the same physical machine as the victim).",
      "<b>Network-level attacks:</b> <b>DNS attacks</b> – domain hijacking (changing a domain without the owner's permission) and cross-site scripting (redirecting a user to the hacker's site to steal credentials); <b>IP spoofing / DoS</b> (flooding a server with requests); <b>man-in-the-middle</b> (when SSL is not properly configured); <b>network sniffing</b> (capturing unencrypted data)."
    ]},
    { h: "Trends and shared responsibility", items: [
      "2020–2021 trends: remote work and cloud adoption accelerated; external attacks on cloud accounts rose (630% reported); top trends included cybersecurity mesh, identity-first security and cyber-savvy boards.",
      "<b>Cloud misconfiguration</b> is driven by lack of policy and oversight, team negligence, insufficient awareness, too little expertise, alert fatigue, human error and different policy frameworks across the SDLC.",
      "<b>Security is a shared responsibility:</b> the customer secures applications (secure coding, WAF, scanning), hosts (patching, access management, hardening) and part of the network, while the provider secures the hypervisor, physical infrastructure and perimeter. Remote-work tips: update technology, back up daily, use a VPN, secure the home network, use passphrases, watch for phishing."
    ]}
  ],
  terms: [
    ["Data breach", "Loss of confidentiality or integrity of data."], ["Data lock-in", "Losing data or access when moving between vendors."], ["Data remanence", "Residual data after nominal erasure."], ["Guest hopping", "Attack on one VM via another VM on the same hardware."],
    ["Side channel attack", "Malicious VM co-located with the victim to extract information."], ["Cookie poisoning", "Modifying cookies to gain unauthorised access."], ["Malicious insider", "Employee with privileged access who abuses it."], ["Domain hijacking", "Changing a domain's ownership details without permission."],
    ["Man in the middle", "Intercepting traffic, easy when SSL is misconfigured."], ["Network sniffing", "Capturing unencrypted traffic."], ["Shared responsibility", "Provider secures the cloud; customer secures what it puts in the cloud."]
  ]
},
{
  id: 10, pdf: null, pages: 0,
  title: "Exam Topics Beyond the Slides",
  desc: "Supplementary notes on topics the past papers ask that the slides barely cover: cloud brokers, trust boundary, delivery-model pricing, FaaS, data-centre design, accelerated computing, containers versus VMs, fault tolerance, encryption and IAM, and migration (general knowledge, not from the slides).",
  sections: [
    { h: "Cloud broker and cloud pricing", items: [
      "<b>Cloud broker:</b> an intermediary between cloud consumers and providers. Services: <b>service intermediation</b> (add value such as identity management or billing), <b>aggregation</b> (combine several services), <b>arbitrage</b> (choose the best-priced provider), <b>customisation/integration</b>, <b>migration and negotiation of contracts and SLAs</b>, monitoring and governance.",
      "<b>Pricing examples by model:</b> IaaS – per hour or per second of VM, storage GB-month, data transfer (on-demand, reserved, spot). PaaS – per application instance or per request/compute-hour, per database size. SaaS – per user per month, tiered subscription, freemium.",
      "<b>Trust boundary implications of the cloud:</b> the boundary extends beyond the organisation to include the provider; data now travels over the Internet; shared tenants; provider staff and subcontractors become part of the trust relationship; the organisation depends on the provider's controls and must verify them (audits, SLAs, encryption)."
    ]},
    { h: "Serverless / FaaS and delivery models", items: [
      "<b>FaaS (serverless)</b> runs short event-triggered functions, auto-scaled and billed per execution; no servers or runtime to manage. It is <b>often considered a type of PaaS</b> (a more abstract, finer-grained, event-driven form) but differs: no always-running application, scale-to-zero, billed per invocation. A defensible answer agrees partly and justifies with these points.",
      "<b>Three primary delivery models:</b> IaaS, PaaS, SaaS – explain each with who manages what and an example."
    ]},
    { h: "Data-centre design and accelerated computing", items: [
      "<b>Modularity and standardisation:</b> standard racks, servers, power and cooling units (containers/pods) allow fast scaling, easy replacement, lower cost, consistent operations, redundancy and fault isolation, and automation – making the data centre functional, scalable and resilient.",
      "<b>Resources in a virtualized data centre:</b> physical servers (compute) and storage (SAN/NAS) are pooled by a virtualization layer; a management/orchestration layer (cloud OS) provisions VMs, networks and volumes through APIs and self-service to create a cloud platform.",
      "<b>Why accelerated computing (GPU/FPGA) is hard in the cloud:</b> hardware is expensive and hard to share (limited virtualization and isolation), poor multi-tenancy, hard to live-migrate, scarce capacity makes elasticity and pay-per-use difficult, drivers and software stack differences, data-transfer bottlenecks. Examples: ML training, video transcoding, genomics, financial simulations."
    ]},
    { h: "Containers vs VMs, fault tolerance and migration", items: [
      "<b>Containers vs VMs:</b> containers share the host kernel – lightweight, fast to start, higher density, less overhead; VMs include a full guest OS – stronger isolation, more overhead. For a high-availability app: containers orchestrated by Kubernetes across AZs/regions with replicas, health checks and auto-scaling; VMs when strong isolation or different OSes are needed. Container security challenges in multi-tenant environments: shared kernel (escape), vulnerable images, misconfiguration, secrets leakage, noisy neighbours, network isolation.",
      "<b>Fault tolerance vs high availability:</b> fault tolerance means the system continues operating <b>without interruption or data loss</b> when a component fails (full redundancy, higher cost); high availability minimises downtime and may allow short interruptions during failover.",
      "<b>Auto-scaling + load balancing:</b> load balancers spread requests; auto-scaling adds/removes instances on demand so performance and availability hold during spikes while controlling cost.",
      "<b>Multi-region design:</b> multi-region deployment with global DNS/traffic manager, regional load balancers, replicated databases, CDN, health checks and automated failover. Trade-offs: higher cost and data-replication latency versus availability."
    ]},
    { h: "Security controls and migration planning", items: [
      "<b>Encryption</b> protects confidentiality at rest and in transit (TLS, key management); <b>identity and access management (IAM)</b> enforces authentication, MFA, least privilege, roles and audit trails.",
      "<b>Security strategy for sensitive financial data:</b> private or hybrid cloud, data classification, encryption with customer-managed keys, IAM with MFA, network segmentation, WAF and DDoS protection, monitoring/SIEM, backups and DR, compliance audits (PCI DSS), vendor due diligence.",
      "<b>Deployment model choice (exam pattern):</b> startup, blog, test/dev or global scale → public; sensitive data, military, regulated, tight control → private or on-premises; mix of public services and confidential data → hybrid; shared among research students or an institution → private (or community).",
      "<b>Virtualization plan checklist:</b> inventory and assess servers and utilisation → choose workloads and consolidation ratio → select hypervisor and hardware sizing → design storage, network, HA and backup → security hardening → pilot and phased migration → test, monitor and optimise → staff training and documentation."
    ]}
  ],
  terms: [
    ["Cloud broker", "Intermediary that negotiates, aggregates and manages cloud services for consumers."], ["Trust boundary", "The limit within which an organisation controls and trusts systems; the cloud extends it."], ["FaaS", "Function as a Service: event-triggered functions billed per execution."],
    ["Fault tolerance", "Continuing without interruption or data loss when a component fails."], ["Auto-scaling", "Automatically adding or removing instances according to load."], ["Accelerated computing", "Using GPUs or FPGAs to speed up specialised workloads."],
    ["IAM", "Identity and access management."], ["Consolidation ratio", "Number of virtual servers hosted per physical host."]
  ]
}
];
