-- SEED ROLES
INSERT INTO public.roles (name) VALUES
('admin'),
('user')
ON CONFLICT (name) DO NOTHING;

-- SEED PERMISSIONS
INSERT INTO public.permissions (name) VALUES
('manage_users'),
('view_dashboard'),
('manage_roles'),
('manage_permissions')
ON CONFLICT (name) DO NOTHING;

-- MAP ALL PERMISSIONS TO ADMIN ROLE
INSERT INTO public.role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM public.roles r
JOIN public.permissions p ON true
WHERE r.name = 'admin'
ON CONFLICT DO NOTHING;


INSERT INTO public.users (email, name, password, role_id)
VALUES 
  ('jackharson@example.com', 'Jack Harson', 'secret123', (SELECT id FROM public.roles WHERE name = 'admin')),
  ('zakkiharis@example.com', 'Zakki Haris', 'secret123', (SELECT id FROM public.roles WHERE name = 'admin'))
ON CONFLICT (email) DO NOTHING;