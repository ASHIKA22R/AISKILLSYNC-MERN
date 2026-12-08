# API quick test examples

Register:
```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"name":"Test Student","email":"student@example.com","password":"Password123"}'
```

Login:
```bash
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"student@example.com","password":"Password123"}'
```

For protected routes, copy the returned token and use:
`Authorization: Bearer YOUR_TOKEN`

Skill gap:
```bash
curl -X POST http://localhost:5000/api/skills/gap -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_TOKEN" -d '{"targetRole":"Frontend Developer","currentSkills":["HTML","CSS","JavaScript"],"jobDescription":"We need React, TypeScript, REST APIs, Git and testing."}'
```
