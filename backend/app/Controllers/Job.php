<?php

namespace App\Controllers;

use App\Models\JobModel;
use App\Models\CategoryModel;

class Job extends BaseController
{
    protected $jobModel;
    protected $categoryModel;

    public function __construct()
    {
        $this->jobModel = new JobModel();
        $this->categoryModel = new CategoryModel();
    }

    // Job List
    public function index()
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        $data['jobs'] = $this->jobModel
            ->select('jobs.*, categories.name as category_name')
            ->join('categories', 'categories.id = jobs.category_id')
            ->orderBy('jobs.id', 'DESC')
            ->findAll();

        return view('admin/jobs/index', $data);
    }

    // Add Job Form
    public function create()
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        $data['categories'] = $this->categoryModel
            ->where('status', 1)
            ->findAll();

        return view('admin/jobs/create', $data);
    }

    // Save Job
    public function store()
    {
        $jobData = [
            'category_id'   => $this->request->getPost('category_id'),
            'title'         => $this->request->getPost('title'),
            'company_name'  => $this->request->getPost('company_name'),
            'state'         => $this->request->getPost('state'),
            'city'          => $this->request->getPost('city'),
            'location'      => $this->request->getPost('location'),
            'salary'        => $this->request->getPost('salary'),
            'experience'    => $this->request->getPost('experience'),
            'qualification' => $this->request->getPost('qualification'),
            'job_type'      => $this->request->getPost('job_type'),
            'vacancy'       => $this->request->getPost('vacancy'),
            'description'   => $this->request->getPost('description'),
            'skills'        => $this->request->getPost('skills'),
            'last_date'     => $this->request->getPost('last_date'),
            'is_featured'   => $this->request->getPost('is_featured'),
            'status'        => $this->request->getPost('status'),
        ];

        $companyLogo = $this->request->getFile('company_logo');
        if ($companyLogo && $companyLogo->isValid() && !$companyLogo->hasMoved()) {
            if (!is_dir(FCPATH . 'uploads/company')) {
                mkdir(FCPATH . 'uploads/company', 0755, true);
            }

            $fileName = $companyLogo->getRandomName();
            $companyLogo->move(FCPATH . 'uploads/company', $fileName);
            $jobData['company_logo'] = $fileName;
        }

        $this->jobModel->save($jobData);

        return redirect()->to('/jobs')
            ->with('success', 'Job Added Successfully.');
    }

    // Edit Job Form
    public function edit($id)
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        $data['job'] = $this->jobModel->find($id);

        $data['categories'] = $this->categoryModel
            ->where('status', 1)
            ->findAll();

        return view('admin/jobs/edit', $data);
    }

    // Update Job
    public function update($id)
    {
        $jobData = [
            'category_id'   => $this->request->getPost('category_id'),
            'title'         => $this->request->getPost('title'),
            'company_name'  => $this->request->getPost('company_name'),
            'state'         => $this->request->getPost('state'),
            'city'          => $this->request->getPost('city'),
            'location'      => $this->request->getPost('location'),
            'salary'        => $this->request->getPost('salary'),
            'experience'    => $this->request->getPost('experience'),
            'qualification' => $this->request->getPost('qualification'),
            'job_type'      => $this->request->getPost('job_type'),
            'vacancy'       => $this->request->getPost('vacancy'),
            'description'   => $this->request->getPost('description'),
            'skills'        => $this->request->getPost('skills'),
            'last_date'     => $this->request->getPost('last_date'),
            'is_featured'   => $this->request->getPost('is_featured'),
            'status'        => $this->request->getPost('status'),
        ];

        $companyLogo = $this->request->getFile('company_logo');
        if ($companyLogo && $companyLogo->isValid() && !$companyLogo->hasMoved()) {
            if (!is_dir(FCPATH . 'uploads/company')) {
                mkdir(FCPATH . 'uploads/company', 0755, true);
            }

            $fileName = $companyLogo->getRandomName();
            $companyLogo->move(FCPATH . 'uploads/company', $fileName);
            $jobData['company_logo'] = $fileName;
        }

        $this->jobModel->update($id, $jobData);

        return redirect()->to('/jobs')
            ->with('success', 'Job Updated Successfully.');
    }

    // Delete Job
    public function delete($id)
    {
        $this->jobModel->delete($id);

        return redirect()->to('/jobs')
            ->with('success', 'Job Deleted Successfully.');
    }
}