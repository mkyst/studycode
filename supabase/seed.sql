insert into public.learning_paths (slug, title, description, order_index)
values
  ('frontend', '前端开发', '从 HTML/CSS 到 Next.js', 1),
  ('backend', '后端开发', '从 API 到数据库与部署', 2),
  ('database', '数据库', 'SQL 与性能优化', 3)
on conflict (slug) do nothing;
