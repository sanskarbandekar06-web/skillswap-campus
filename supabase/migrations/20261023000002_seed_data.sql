-- ==============================================================================
-- SkillSwap Campus - Schema Migration: Taxonomy & Demo Seed Data
-- Migration: 20261023000002_seed_data.sql
-- ==============================================================================

-- Core Skill Categories Taxonomy
insert into public.skills (name, category, icon, description) values
  ('React 19 & Next.js', 'Programming & Dev', 'code', 'Modern React hooks, server components, and responsive frontends'),
  ('Python & FastApi', 'Programming & Dev', 'terminal', 'Backend scripting, algorithmic problem solving, and API engineering'),
  ('UI/UX Design Systems', 'UI/UX Design', 'brush', 'Figma auto-layout, design tokens, responsive typography, and prototypes'),
  ('Figma Prototyping', 'UI/UX Design', 'design_services', 'High-fidelity interactive mockups and micro-animations'),
  ('Blender 3D Modeling', 'Video & Motion', 'view_in_ar', 'Mesh geometry, hard surface modeling, materials, and lighting'),
  ('Motion Graphics & After Effects', 'Video & Motion', 'movie', 'Keyframing, kinetic typography, and reels post-production'),
  ('Conversational Mandarin', 'Languages', 'translate', 'Everyday dialogue, HSK1-3 vocabulary, and campus communication'),
  ('German for Engineers (A2-B1)', 'Languages', 'language', 'Technical reading, conversational practice, and study abroad prep'),
  ('Data Structures & Algorithms', 'Academics & Tutoring', 'account_tree', 'Trees, graphs, dynamic programming, and interview preparation'),
  ('Machine Learning & PyTorch', 'Data Science & AI', 'psychology', 'Neural networks, dataset preprocessing, and model fine-tuning'),
  ('Public Speaking & Pitch Decks', 'Business & Public Speaking', 'campaign', 'Storytelling, slide design, case competitions, and stage presence'),
  ('Digital Audio & Logic Pro', 'Music & Audio', 'graphic_eq', 'Beat making, mixing, audio equalization, and vocal processing')
on conflict (name) do nothing;
