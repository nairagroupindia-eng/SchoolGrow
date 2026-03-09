INSERT INTO tenants (id, name, subdomain) VALUES
('11111111-1111-1111-1111-111111111111', 'Green Valley School', 'greenvalley');

INSERT INTO roles (tenant_id, name)
VALUES ('11111111-1111-1111-1111-111111111111', 'School Admin'),
       ('11111111-1111-1111-1111-111111111111', 'Teacher'),
       ('11111111-1111-1111-1111-111111111111', 'Student');
