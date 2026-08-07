export interface Job {
  id: string;
  category_id: string;
  category_name: string;

  title: string;
  company_name: string;

  state: string;
  city: string;
  location: string;

  salary: string;
  experience: string;
  qualification: string;

  job_type: string;
  vacancy: string;

  description: string;
  skills: string;

  company_logo: string | null;

  last_date: string;

  is_featured: string;
  status: string;

  created_at: string;
  updated_at: string;
}