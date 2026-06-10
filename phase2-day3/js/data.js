/* ═══════════════════════════════════════════════════════════════
   NEXUSADMIN — data.js
   Mock data for users table and other dynamic content
═══════════════════════════════════════════════════════════════ */

const USERS = [
  { id: 'USR001', name: 'Sarah Johnson',   email: 'sarah.j@nexus.io',     role: 'Admin',  status: 'Active',   joined: 'Jan 12, 2024', avatar: 'SJ' },
  { id: 'USR002', name: 'Marcus Williams', email: 'm.williams@nexus.io',   role: 'Editor', status: 'Active',   joined: 'Feb 03, 2024', avatar: 'MW' },
  { id: 'USR003', name: 'Priya Sharma',    email: 'priya.s@nexus.io',      role: 'Viewer', status: 'Active',   joined: 'Feb 18, 2024', avatar: 'PS' },
  { id: 'USR004', name: 'Liam O\'Brien',  email: 'liam.ob@nexus.io',      role: 'Editor', status: 'Inactive', joined: 'Mar 07, 2024', avatar: 'LO' },
  { id: 'USR005', name: 'Aiko Tanaka',     email: 'aiko.t@nexus.io',       role: 'Viewer', status: 'Active',   joined: 'Mar 22, 2024', avatar: 'AT' },
  { id: 'USR006', name: 'Carlos Mendez',   email: 'c.mendez@nexus.io',     role: 'Admin',  status: 'Active',   joined: 'Apr 01, 2024', avatar: 'CM' },
  { id: 'USR007', name: 'Fatima Al-Hassan',email: 'fatima.h@nexus.io',     role: 'Editor', status: 'Active',   joined: 'Apr 15, 2024', avatar: 'FA' },
  { id: 'USR008', name: 'Ethan Brooks',    email: 'ethan.b@nexus.io',      role: 'Viewer', status: 'Inactive', joined: 'May 03, 2024', avatar: 'EB' },
  { id: 'USR009', name: 'Nina Kowalski',   email: 'nina.k@nexus.io',       role: 'Editor', status: 'Active',   joined: 'May 20, 2024', avatar: 'NK' },
  { id: 'USR010', name: 'James Oduya',     email: 'james.o@nexus.io',      role: 'Viewer', status: 'Active',   joined: 'Jun 05, 2024', avatar: 'JO' },
  { id: 'USR011', name: 'Mei Lin Chen',    email: 'mei.c@nexus.io',        role: 'Editor', status: 'Active',   joined: 'Jun 18, 2024', avatar: 'ML' },
  { id: 'USR012', name: 'Arjun Patel',     email: 'arjun.p@nexus.io',      role: 'Admin',  status: 'Active',   joined: 'Jul 02, 2024', avatar: 'AP' },
  { id: 'USR013', name: 'Sofia Rossi',     email: 'sofia.r@nexus.io',      role: 'Viewer', status: 'Active',   joined: 'Jul 14, 2024', avatar: 'SR' },
  { id: 'USR014', name: 'David Kim',       email: 'd.kim@nexus.io',        role: 'Editor', status: 'Inactive', joined: 'Aug 01, 2024', avatar: 'DK' },
  { id: 'USR015', name: 'Amara Diallo',    email: 'amara.d@nexus.io',      role: 'Viewer', status: 'Active',   joined: 'Aug 20, 2024', avatar: 'AD' },
  { id: 'USR016', name: 'Oscar Persson',   email: 'oscar.p@nexus.io',      role: 'Editor', status: 'Active',   joined: 'Sep 05, 2024', avatar: 'OP' },
  { id: 'USR017', name: 'Hannah Fischer',  email: 'hannah.f@nexus.io',     role: 'Viewer', status: 'Active',   joined: 'Sep 19, 2024', avatar: 'HF' },
  { id: 'USR018', name: 'Ravi Gupta',      email: 'ravi.g@nexus.io',       role: 'Admin',  status: 'Active',   joined: 'Oct 08, 2024', avatar: 'RG' },
  { id: 'USR019', name: 'Isabelle Martin', email: 'isabelle.m@nexus.io',   role: 'Viewer', status: 'Inactive', joined: 'Oct 23, 2024', avatar: 'IM' },
  { id: 'USR020', name: 'Kwame Asante',    email: 'kwame.a@nexus.io',      role: 'Editor', status: 'Active',   joined: 'Nov 10, 2024', avatar: 'KA' },
  { id: 'USR021', name: 'Yuki Nakamura',   email: 'yuki.n@nexus.io',       role: 'Viewer', status: 'Active',   joined: 'Nov 28, 2024', avatar: 'YN' },
  { id: 'USR022', name: 'Ben Thompson',    email: 'ben.t@nexus.io',        role: 'Editor', status: 'Active',   joined: 'Dec 05, 2024', avatar: 'BT' },
  { id: 'USR023', name: 'Layla Hassan',    email: 'layla.h@nexus.io',      role: 'Viewer', status: 'Inactive', joined: 'Dec 18, 2024', avatar: 'LH' },
  { id: 'USR024', name: 'Tom Nguyen',      email: 'tom.n@nexus.io',        role: 'Editor', status: 'Active',   joined: 'Jan 04, 2025', avatar: 'TN' },
];

const AVATAR_COLORS = {
  Admin:  '#6366f1',
  Editor: '#14b8a6',
  Viewer: '#f59e0b',
};