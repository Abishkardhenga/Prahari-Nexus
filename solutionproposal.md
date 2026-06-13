Prahari Nexus
AI-Powered Criminal Intelligence System for Nepal Police

The Problem

Nepal Police receives thousands of cybercrime complaints annually, but each complaint is treated as an isolated case. When 50 victims report the same phone
number, crypto wallet, or social media handle, investigators have no way to know these cases are connected.
Current Reality:
● A scammer defrauds victims across Kathmandu, Pokhara, and Chitwan
● Each district files separate FIRs
● Investigators manually analyze screenshots and evidence
● The connection is never discovered
● The criminal continues operating
The Gap:
Nepal Police has complaint registration systems, but lacks an intelligence layer that connects the dots.
Our Solution
An AI-powered intelligence platform that automatically extracts criminal identifiers from complaints and evidence, links related cases across districts, and surfaces
hidden criminal networks for investigators.



Core Capabilities

Feature Description
Entity Extraction AI analyzes complaint text, screenshots, and documents to extract phone numbers, email addresses, social media handles,

crypto wallets, bank accounts, and other identifiers

Automatic Case
Linking

When a new complaint contains an identifier matching previous cases, the system automatically links them and alerts
investigators

Network
Visualization

Interactive graph showing connections between criminals, victims, and shared identifiers - revealing organized crime
patterns

Cross-District
Intelligence

Real-time intelligence sharing across all 77 districts without manual coordination

Investigation
Summaries

AI-generated briefings for each case cluster: timeline, victim count, total amount defrauded, geographic spread
(Post-hackathon feature)


How It Works

**Hackathon MVP Flow:**
Citizen Files Complaint (text-based form)
↓
Gemini AI Extracts Identifiers (phone, wallet, username, etc.)
↓
Save to JSON + Create Neo4j Nodes
↓
System Searches for Matches in Graph Database
↓
Match Found? → Create LINKED_VIA Relationships
↓
Update Criminal Network Graph
↓
Display Linked Cases on Dashboard

**Full Product Flow (Post-Hackathon):**
Same as above, plus:
↓
Generate AI Investigation Summary
↓
Calculate Risk & Priority Score
↓
Trigger Emerging Threat Alerts (if pattern detected)
↓
Update Cross-District Intelligence Map
↓
Notify Investigators via Dashboard/Email

MVP vs. Full Product Scope

| Feature | Hackathon MVP (8-10 hrs) | Full Product (12 weeks) |
|---------|--------------------------|-------------------------|
| **AI Entity Extraction** | ✅ Gemini API (5 entity types) | ✅ + Multi-modal (images, docs) |
| **Case Linking** | ✅ Automatic via shared entities | ✅ + Confidence scoring |
| **Network Visualization** | ✅ Basic force graph | ✅ + Multi-entity nodes, filters |
| **Database** | ✅ JSON + Neo4j | ✅ + Firebase real-time sync |
| **Dashboard** | ✅ Stats + complaint list | ✅ + Priority queue, alerts |
| **Investigation Summaries** | ❌ (Post-hackathon) | ✅ AI-generated case briefings |
| **Risk Scoring** | ❌ (Post-hackathon) | ✅ Auto-prioritization (Critical/High/Medium/Low) |
| **Threat Detection** | ❌ (Post-hackathon) | ✅ Real-time pattern alerts |
| **Intelligence Map** | ❌ (Post-hackathon) | ✅ Interactive Nepal heatmap |
| **Mobile App** | ❌ (Post-hackathon) | ✅ React Native citizen reporting |
| **Nepali Language** | ❌ (Post-hackathon) | ✅ Multi-language UI + AI support |

Example Scenario
Day 1: Victim in Kathmandu reports fraud. The scammer used the phone +977-98XXXXXXXX and Instagram @fake_trader.
Day 3: Victim in Pokhara reports similar fraud. Same Instagram handle detected.
Day 5: Victim in Biratnagar reports fraud. Same phone number detected.

Prahari Nexus Output:
"Alert: 3 complaints linked to organized fraud network operating across 3 districts. Common identifiers: +977-98XXXXXXXX, @fake_trader. Estimated
loss: NPR 4,50,000. Recommend coordinated investigation."


Tech Stack

Layer Technology Why
AI Engine Gemini API FREE tier, excellent entity extraction, supports Nepali language understanding
Web Dashboard Next.js 14 (App Router) Fast, modern interface for investigators
Backend Node.js + Express Scalable API layer
Database (MVP) JSON Files Fast read/write for complaint data
Graph Database Neo4j Criminal network relationship mapping & visualization
Deployment Vercel (Frontend) + Render (Backend) + Neo4j Aura Free tiers available, fast deployment for hackathon
Future Enhancement Firebase Firestore (if time permits) Real-time sync across districts for production



Key Differentiators
1. **AI-First Intelligence Layer** - Automatic entity extraction & case linking (not manual data entry)
2. **Graph Database Architecture** - Neo4j reveals hidden criminal networks visually
3. **Free & Fast** - Gemini API (no cost) + cloud deployment (no hardware needed)
4. **Works WITH Existing Systems** - Adds intelligence layer without replacing current infrastructure
5. **Scalable Architecture** - Starts with JSON files (hackathon), scales to Firebase (production)

**Post-Hackathon Differentiators:**
6. **Nepali Language Support** - Gemini AI understands Nepali text and Romanized Nepali
7. **Privacy-First Design** - Anonymous reporting option for sensitive crimes
8. **Cross-District Real-Time Intelligence** - Firebase enables instant sharing across all 77 districts

5

Alignment with Nepal Police Systems
Prahari Nexus is designed to complement, not replace existing Nepal Police infrastructure:
1. Integration with Existing Complaint Systems
● Works alongside the current online complaint portal (nepalpolice.gov.np/complaint)
● Can import data from existing FIR databases via secure APIs
● Does not require citizens to change how they file complaints
2. Aligns with Organizational Structure
● District-level dashboards respect existing jurisdictional boundaries
● Cross-district intelligence requires explicit sharing approval from DSPs
● Audit trails for all data access ensure accountability
3. Supports Current Investigation Workflows
● Investigators continue using their existing tools
● Prahari Nexus provides supplementary intelligence reports
● No mandatory training burden - intuitive interface
4. Addresses Real Operational Challenges
● Reduces manual evidence analysis time (hours → minutes)
● Solves coordination gaps between Cyber Bureau and district offices
● Provides documented evidence chain for court proceedings
5. Realistic Resource Requirements
● Cloud-hosted (no hardware procurement needed)
● Works on existing police computers and mobile devices
● Phased rollout possible: start with Cyber Bureau, expand to districts

6

6. Data Security & Compliance
● All data stored in Nepal-compliant cloud infrastructure
● Role-based access control
● Encrypted data transmission
● Regular security audits

Hackathon Deliverables (8-10 hours)

1. Working web dashboard (deployed live):
● AI entity extraction using Gemini API (phone, email, social media, crypto wallets, bank accounts)
● Automatic case linking when shared identifiers detected
● Network visualization graph (Neo4j-powered)
● Dashboard with stats: total complaints, linked cases, districts
● Complaint submission form
2. Technical architecture documentation
3. Demo with 3 seed complaints showing cross-district criminal network

Post-Hackathon Enhancements (if time permits):
● Mobile app for citizen reporting
● Firebase integration for real-time sync
● Investigation summary generation
● Multi-language support (Nepali UI)

Team Experience
Abhiskar Dhenga (Senior FullStack Developer):
● 1st Place – CYPHERPUNK LOCAL TRACK (December 2025)
● 2nd Place – International Sui Hackathon, organized by Ibriz (April 2025)
● 2nd Place – National Earbit Hackathon (September 2025)
● Organizer – BuildStation Butwal: 2-day hands-on build sessions (May 2026)
● Community Organizer – Cyberpunk Mixer & City Mixer Butwal (Web3 community events)

7

Chandrama Pokhrel (UI/UX Designer):
● Participated in CodeFest hackathon
● Experienced UI/UX designer focused on creating intuitive interfaces .
Nibedak Adhikari (FullStack Dev):
● Organizer – SHARK-A-THON with K1000, KIIT University.
● Organized multiple university-level hackathons.
● Vice President - Kiit International Students’ Society, KIIT University.
● Organized different cultural events with Kiit International Students’ Society.
Sajan Dhakal (Tech Lead):
● 1st Place in hackathon
● 3rd Place in hackathon
● 2nd Place in hackathon
● President – Tech Club Techniki, Amity University
● Organized 3 hackathons
● Participated in 6 hackathons

One-Liner
Prahari Nexus helps Nepal Police automatically connect scattered complaints and uncover hidden criminal networks using AI - turning isolated reports
into actionable intelligence.