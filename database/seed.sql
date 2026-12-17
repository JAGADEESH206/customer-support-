-- SupportMind AI Database Seed Data
-- Version 1.0

-- Insert default admin user
INSERT INTO users (email, password_hash, full_name, role) VALUES (
    'admin@supportmind.ai',
    '$2b$12$LQv3eHa1x2y3z4a5b6c7d8e9f0a1b2c3d4e5f6g7h8i9j0k1l2m3n4', -- hashed 'admin123'
    'Admin User',
    'admin'
);

-- Insert sample customers
INSERT INTO customers (user_id, phone, company) VALUES
(1, '+1-555-0101', 'Acme Corp'),
(1, '+1-555-0102', 'TechStart Inc'),
(1, '+1-555-0103', 'Global Industries');

-- Insert sample tickets
INSERT INTO tickets (customer_id, issue, priority, status) VALUES
(1, 'Login failure after password reset', 'high', 'open'),
(2, 'Integration issue with API', 'medium', 'in-progress'),
(3, 'Performance degradation in dashboard', 'low', 'open');

-- Insert sample knowledge base entries
INSERT INTO knowledge_base (title, content, category) VALUES
('Login Troubleshooting', 'Step-by-step guide for resolving login issues', 'authentication'),
('API Integration Guide', 'How to integrate with our API', 'api'),
('Performance Optimization', 'Tips for improving dashboard performance', 'performance');

-- Insert sample hindsight memories
INSERT INTO hindsight_memories (customer_id, content, memory_type, relevance_score) VALUES
(1, 'Customer had login issue last month, resolved with password reset link', 'recall', 0.85),
(2, 'API integration tested successfully in staging environment', 'reflect', 0.72),
(3, 'Dashboard performance improved after cache invalidation', 'retain', 0.91);