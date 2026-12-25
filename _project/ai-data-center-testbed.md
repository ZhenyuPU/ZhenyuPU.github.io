---
title: "AI Server Rack Testbed & Digital Twin"
subtitle: "An instrumented rack-level platform for thermal modeling, data acquisition, and closed-loop cooling control"
collection: project
featured: true
permalink: /projects/ai-data-center-testbed/
role: "Project Lead"
institution: "Xi'an Jiaotong University"
status: "Ongoing"
image: "/images/projects/testbed/testbed-overview.webp"
overview: >-
  AI data centers combine high rack power density, bursty accelerator workloads,
  and hybrid air–liquid cooling. These conditions make thermal dynamics strongly
  transient and difficult to reproduce with simulation alone. I led the design and
  integration of an instrumented AI server-rack testbed that connects rack-level
  computing, room cooling, field sensing, on-site photovoltaic and kinetic energy
  harvesting, server telemetry, and a real-time 3D digital twin in one experimental
  loop. The platform provides a controlled environment for validating
  control-oriented thermal models and testing monitoring and cooling strategies
  before deployment at scale.
stats:
  - value: "NVIDIA L20"
    label: "AI server"
  - value: "18"
    label: "PT100 temperature probes"
  - value: "7"
    label: "Airflow sensors"
  - value: "3"
    label: "Power meters"
gallery:
  - image: "/images/projects/testbed/testbed-overview.webp"
    alt: "Enclosed rack-room testbed with a glass partition, an AI server rack, and a wall-mounted cooling unit."
    label: "Physical testbed"
    caption: "The enclosed rack-room platform with the AI server rack and dedicated cooling unit."
  - image: "/images/projects/testbed/rack-and-cooling.webp"
    alt: "View inside the enclosure showing the AI server rack, rack-mounted equipment, and cooling unit."
    label: "Rack & cooling"
    caption: "Inside the enclosure: rack-mounted computing equipment and the wall-mounted cooling unit."
  - image: "/images/projects/testbed/digital-twin.webp"
    alt: "DC TwinLab digital-twin interface showing a live 3D view of the testbed and monitoring panel."
    label: "Digital twin"
    caption: "DC TwinLab real-time monitoring view, synchronized with the physical testbed."
contributions:
  - title: "Built an instrumented AI server-rack testbed"
    text: >-
      Led the design and commissioning of the enclosed rack-room platform,
      integrating the AI server, wall-mounted cooling unit, field instruments, and
      data links. Added photovoltaic panels and bicycle-based mechanical energy
      harvesting for on-site generation.
  - title: "Integrated multi-source data acquisition"
    text: >-
      Deployed 7 airflow sensors, 18 PT100 temperature probes, 3 power meters,
      a door contact, and an AC controller over RS485/Modbus RTU, together with
      6 temperature/humidity sensors, 2 CO2 sensors, an illuminance sensor, a
      battery coulomb counter, and an MPPT unit.
  - title: "Connected server telemetry with field measurements"
    text: >-
      Acquired GPU metrics through NVML, fan speed and chassis power through
      BMC/IPMI, and CPU, memory, and disk telemetry through Ubuntu-based
      collection, aggregating them with field measurements over TCP/JSON for
      synchronized logging.
  - title: "Developed a real-time 3D digital twin and control interface"
    text: >-
      Built a synchronized 3D digital twin for live and historical operating data,
      with export and manual or automatic air-conditioning control, including
      setpoint, fan-speed, and mode commands for control experiments.
capabilities:
  - title: "Synchronized data acquisition"
    text: >-
      Continuous logging of thermal, airflow, power, environmental,
      renewable-generation, battery/MPPT, and server telemetry within one
      experimental record.
  - title: "Real-time 3D digital twin"
    text: >-
      Synchronized live 3D state visualization, historical operation data,
      multi-signal trend inspection, and CSV export for experiment analysis.
  - title: "Closed-loop cooling control"
    text: >-
      Remote AC commands and automatic strategies provide the actuation and
      feedback path for model validation, MPC, and learning-based control studies.
related_publications:
  - ref: "aidc-thermal"
    label: "Control-Oriented Thermal Dynamic Modeling for Hybrid-Cooled Data Centers"
    note: "Related thermal-modeling research from the same program; this paper validates its modeling framework on a separate 49-rack production data center."
---
