---
title: "AI Data Center Physical Testbed & Digital Twin"
subtitle: "A physical-digital experimental platform for thermal modeling and closed-loop cooling control"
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
  integration of a physical testbed that connects a rack-mounted AI server,
  room-level cooling, field sensing, server telemetry, and a digital-twin interface
  in one experimental loop. The platform provides a controlled environment for
  validating control-oriented thermal models and testing monitoring and cooling
  strategies before deployment at scale.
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
  - title: "Led end-to-end platform design and commissioning"
    text: >-
      Defined the sensing and control architecture, assembled the rack-room setup,
      and brought the AI server, cooling unit, field devices, and data links into a
      single operating testbed.
  - title: "Built the multi-source sensing and acquisition layer"
    text: >-
      Integrated 7 airflow sensors, 18 PT100 temperature probes, 3 power meters,
      a door contact, and an AC controller over RS485/Modbus RTU, together with
      6 temperature/humidity sensors, 2 CO2 sensors, an illuminance sensor, a
      battery coulomb counter, and an MPPT unit.
  - title: "Unified field measurements with server telemetry"
    text: >-
      Connected Ubuntu-based collection of CPU, memory, disk, GPU (NVML), fan,
      and chassis power (BMC/IPMI) data with field measurements over TCP/JSON for
      synchronized logging and preprocessing.
  - title: "Developed the DC TwinLab digital-twin and control interface"
    text: >-
      Built the interface for real-time 3D monitoring, historical operation data
      with export, and manual or automatic AC control, including setpoint, fan-speed,
      and mode commands for control experiments.
capabilities:
  - title: "Synchronized data acquisition"
    text: >-
      Continuous logging of thermal, airflow, power, environmental, battery/MPPT,
      and server telemetry within one experimental record.
  - title: "Digital twin & operation data"
    text: >-
      Live 3D state visualization, historical queries, multi-signal trend
      inspection, and CSV export for experiment analysis.
  - title: "Closed-loop cooling control"
    text: >-
      Remote AC commands and automatic strategies provide the actuation and
      feedback path for model validation, MPC, and learning-based control studies.
related_publications:
  - ref: "aidc-thermal"
    label: "Control-Oriented Thermal Dynamic Modeling for Hybrid-Cooled Data Centers"
    note: "Related thermal-modeling research from the same program; this paper validates its modeling framework on a separate 49-rack production data center."
---
