---
title: Architecture
---
Shared contracts, server authority and client presentation have separate responsibilities. The core coordinates explicitly registered modules through initialization, startup and shutdown.

Optional subsystems are composed by the host. Single-player and multiplayer are first-class targets; protected state still requires appropriate server authority. Development tooling remains separate from the shipped runtime.