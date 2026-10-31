// Portfolio demo mode: answers every API call in the browser with sample data,
// so the app works without the backend, Supabase or OpenAI. Nothing leaves the browser.

const post = (
  id: number,
  title: string,
  companyname: string,
  location: string,
  duration: string,
  positions: number,
  requiredMajors: string[],
  requiredSkills: string[],
  description: string
) => ({
  id,
  status: 'approved',
  title,
  companyname,
  location,
  duration,
  positions,
  requiredMajors,
  requiredSkills,
  description,
});

const posts = [
  post(1, 'Frontend Developer Intern', 'Sample Tech Co.', 'Yangon', '3 months', 3, ['Computer Science', 'Software Engineering'], ['React', 'TypeScript', 'Tailwind'], 'Build customer dashboards with the product team and ship features every sprint.'),
  post(2, 'Backend Developer Intern', 'Mingalar Systems (Sample)', 'Yangon', '6 months', 2, ['Computer Science'], ['Java', 'Spring Boot', 'SQL'], 'Design REST APIs and help maintain the payments service.'),
  post(3, 'Mobile App Intern', 'Golden Apps (Sample)', 'Mandalay', '3 months', 2, ['Software Engineering'], ['Flutter', 'Dart'], 'Work on a consumer app used by thousands of people across Myanmar.'),
  post(4, 'Data Analyst Intern', 'Sample Insights Ltd.', 'Remote', '4 months', 1, ['Computer Science', 'Information Technology'], ['SQL', 'Python', 'Power BI'], 'Turn raw sales data into weekly reports for the leadership team.'),
  post(5, 'QA Engineer Intern', 'Sample Tech Co.', 'Yangon', '3 months', 2, ['Information Technology'], ['Testing', 'Playwright'], 'Write test plans and automate regression checks for web products.'),
  post(6, 'UI/UX Design Intern', 'Pixel Bagan (Sample)', 'Remote', '3 months', 1, ['Computer Science', 'Software Engineering'], ['Figma', 'User Research'], 'Prototype new flows and test them with real students.'),
];

const companies = [
  { id: 'c1', name: 'Sample Tech Co.' },
  { id: 'c2', name: 'Mingalar Systems (Sample)' },
  { id: 'c3', name: 'Golden Apps (Sample)' },
];

const reviews: Record<string, unknown>[] = [
  { id: 1, seniorName: 'Aye Chan (sample)', companyName: 'Sample Tech Co.', rating: 5, reviewText: 'Great mentors and real production work from week two.', createdAt: '2026-05-10T09:00:00Z' },
  { id: 2, seniorName: 'Min Thu (sample)', companyName: 'Mingalar Systems (Sample)', rating: 4, reviewText: 'Fast-paced team. I learned a lot about API design and code review.', createdAt: '2026-04-02T09:00:00Z' },
  { id: 3, isAnonymous: true, companyName: 'Golden Apps (Sample)', rating: 4, reviewText: 'Friendly culture. Ask for feedback early and you will grow quickly.', createdAt: '2026-02-18T09:00:00Z' },
];

const profile = {
  id: 101,
  name: 'Demo Student',
  email: 'student@demo.uit',
  major: 'Computer Science',
  year: '4',
  gpa: '3.7',
  about: 'Final-year student looking for a web development internship.',
  phone: '09-000-000-000',
  studentCode: 'UIT-DEMO-101',
  skills: ['React', 'TypeScript', 'SQL'],
  status: 'approved',
  createdAt: '2026-01-15T09:00:00Z',
};

const interviewQuestions = [
  "Welcome to this sample mock interview! This demo uses scripted questions rather than live AI. First question: tell me about a project you're proud of.",
  'Thanks! What was the hardest problem in that project, and how did you solve it?',
  'Good. How do you handle feedback from a mentor or teammate?',
  'Last question: why do you want this internship?',
  "That's the end of the sample interview. In the full version, AI gives you feedback on every answer.",
];

const applied = new Set<string>();

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const parseBody = (init?: RequestInit) => {
  try {
    return typeof init?.body === 'string' ? JSON.parse(init.body) : {};
  } catch {
    return {};
  }
};

const route = (path: string, method: string, init?: RequestInit) => {
  const body = parseBody(init);

  if (path === '/api/v1/user/signIn') {
    const email = String(body.email ?? 'student@demo.uit');
    const role = email.includes('admin') ? 'admin' : email.includes('company') ? 'company' : 'student';
    return json({
      role,
      access_token: 'demo-token',
      user: { id: `demo-${role}`, email, user_metadata: { username: `Demo ${role}` } },
    });
  }
  if (path === '/api/posts/approved') return json(posts);
  if (path.startsWith('/api/applications/applied-ids/')) return json({ appliedIds: [...applied] });
  if (path.startsWith('/api/applications/count/')) return json(applied.size);
  if (path === '/api/applications/quick-apply') {
    applied.add(String(body.companyRequestId));
    return json({ message: 'Applied (demo mode, nothing was saved)' });
  }
  if (path === '/api/student-profiles/me' || path.startsWith('/api/v1/student-profile/')) {
    return json(profile);
  }
  if (path.startsWith('/api/seniors/check-senior-status/')) return json({ canWriteReview: true });
  if (path === '/api/v1/senior-experiences') {
    if (method === 'POST') {
      const review = {
        id: reviews.length + 1,
        seniorName: 'Demo Student',
        ...body,
        createdAt: new Date().toISOString(),
      };
      reviews.unshift(review);
      return json(review);
    }
    return json(reviews);
  }
  if (path === '/api/v1/companies') return json(companies);
  if (path.startsWith('/auth/v1/interviews/by-user/')) return json([]);
  if (path.startsWith('/api/v1/upload/')) return json({ url: '/uit-logo.png' });
  return json({ message: 'Done (demo mode, nothing was saved)' });
};

export const installDemo = () => {
  const realFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(
      typeof input === 'string' ? input : input instanceof URL ? input.href : input.url,
      window.location.origin
    );
    if (url.hostname === 'api.openai.com') {
      const { messages = [] } = parseBody(init);
      const asked = messages.filter((m: { role: string }) => m.role === 'assistant').length;
      const content = interviewQuestions[Math.min(asked, interviewQuestions.length - 1)];
      return json({ choices: [{ message: { content } }] });
    }
    const isApi =
      url.origin === window.location.origin
        ? url.pathname.startsWith('/demo-api')
        : url.hostname === 'localhost';
    if (isApi) {
      const path = url.pathname.replace(/^\/demo-api/, '');
      return route(path, (init?.method ?? 'GET').toUpperCase(), init);
    }
    return realFetch(input, init);
  };

  const banner = document.createElement('div');
  banner.textContent = 'Demo with sample data. Nothing you enter is saved.';
  banner.setAttribute('role', 'status');
  banner.style.cssText =
    'position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:9999;max-width:calc(100vw - 24px);padding:6px 14px;border-radius:999px;background:rgba(15,23,42,.92);border:1px solid rgba(255,255,255,.2);color:#fff;font:12px/1.4 system-ui,sans-serif;text-align:center;pointer-events:none;';
  document.body.appendChild(banner);
};
