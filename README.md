# EventHive — Event & Ticket Booking Backend API

A robust, type-safe RESTful backend API for an **Event & Ticket Booking Platform** built with **Node.js**, **Express**, **TypeScript**, and **PostgreSQL**. Engineered using a clean layered architecture (`routes → controller → service → repository`) with transactional seat management, role-based access control (RBAC), and centralized error handling.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture & Project Structure](#architecture--project-structure)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
  - [Health Check](#1-health-check)
  - [Authentication](#2-authentication)
  - [User Profile](#3-user-profile)
  - [Events](#4-events)
  - [Bookings](#5-bookings)
- [Business Rules & Error Handling](#business-rules--error-handling)

---

## Features

- **JWT Authentication & Security:** Stateless authentication using access & refresh tokens signed with `jsonwebtoken`, and secure password hashing with `bcryptjs`.
- **Role-Based Access Control (RBAC):** Distinct permissions for `organizer` and `attendee` roles along with strict resource ownership verification.
- **Event Management & Search:** Full CRUD operations for events with case-insensitive search (`ILIKE`) across event titles and locations, plus organizer details on single-event queries.
- **Transactional Ticket Booking:** Atomic PostgreSQL transactions (`BEGIN` / `COMMIT` / `ROLLBACK`) with row-level locking (`SELECT ... FOR UPDATE`) to prevent overbooking and race conditions.
- **Seat Restoration on Cancellation:** Cancelling a confirmed booking automatically restores `available_seats` on the parent event inside a single transaction.
- **Centralized Error Handling:** Custom `AppError` class and global error middleware translating domain and PostgreSQL constraint errors into clean, consistent JSON responses.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript (Strict Mode)
- **Database:** PostgreSQL (Neon) with native `pg` connection pool
- **Authentication & Security:** `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv`

---

## Architecture & Project Structure

The codebase follows a strict separation of concerns:

```text
routes → controller → service → repository → PostgreSQL

src/
├── config/
│   └── db.ts                  # PostgreSQL connection pool setup
├── middlewares/
│   ├── auth.middleware.ts     # JWT verification & role-based authorization
│   └── globalErrorHandler.ts  # Centralized error & PostgreSQL constraint handler
├── modules/
│   ├── auth/                  # User registration & login (routes, controller, service, repository, interface)
│   ├── user/                  # Authenticated user profile updates
│   ├── event/                 # Event CRUD & search operations
│   └── booking/               # Transactional ticket booking & cancellation
├── types/
│   └── express.d.ts           # Express Request augmentation (req.user)
├── utils/
│   └── AppError.ts            # Custom operational error class
├── app.ts                     # Express app configuration, routes, and 404/error handlers
└── server.ts                  # Application entry point


 JWT authentication flow : https://drive.google.com/file/d/1nvY1PuBnPxsTnZuNZYYCpjd_3Krj16g_/view?usp=sharing
 Role based authorization (RBAC) : https://drive.google.com/file/d/1k-rHp5oxjDT_8wOUbCCbEcB1TugQ63QH/view?usp=sharing