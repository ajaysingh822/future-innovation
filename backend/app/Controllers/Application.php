<?php

namespace App\Controllers;

use App\Models\ApplicationModel;

class Application extends BaseController
{
    protected $applicationModel;

    public function __construct()
    {
        $this->applicationModel = new ApplicationModel();
    }

    public function index()
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        $data['applications'] = $this->applicationModel
            ->select('applications.*, jobs.title as job_title')
            ->join('jobs', 'jobs.id = applications.job_id')
            ->orderBy('applications.id', 'DESC')
            ->findAll();

        return view('admin/applications/index', $data);
    }

    public function view($id)
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        $data['application'] = $this->applicationModel
            ->select('applications.*, jobs.title as job_title, jobs.company_logo, jobs.company_name')
            ->join('jobs', 'jobs.id = applications.job_id')
            ->where('applications.id', $id)
            ->first();

        if (!$data['application']) {
            return redirect()->to('/applications')->with('error', 'Application not found.');
        }

        return view('admin/applications/view', $data);
    }

    public function updateStatus($id)
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        $status = $this->request->getPost('status');
        if (!in_array($status, ['pending', 'working', 'done', 'rejected'])) {
            return redirect()->back()->with('error', 'Invalid status.');
        }

        $this->applicationModel->update($id, [
            'status' => $status,
        ]);

        return redirect()->back()->with('success', 'Application status updated.');
    }
}