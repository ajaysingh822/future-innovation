<?php

namespace App\Controllers;

use App\Models\AdminModel;
use App\Models\ApplicationModel;

class Admin extends BaseController
{
    // Login Page
    public function login()
    {
        return view('admin/login');
    }

    // Login Check
    public function loginCheck()
    {
        $email = $this->request->getPost('email');
        $password = $this->request->getPost('password');

        $adminModel = new AdminModel();

        $admin = $adminModel->where('email', $email)->first();

        if ($admin) {

            if ($admin['password'] == $password) {

                session()->set([
                    'admin_id' => $admin['id'],
                    'admin_name' => $admin['name'],
                    'isLoggedIn' => true
                ]);

                return redirect()->to('/dashboard');

            } else {

                return redirect()->back()->with('error', 'Wrong Password');

            }

        }

        return redirect()->back()->with('error', 'Email Not Found');
    }

    // Dashboard
    public function dashboard()
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        $applicationModel = new ApplicationModel();

        $data['pending_count'] = $applicationModel->where('status', 'pending')->countAllResults();
        $data['working_count'] = $applicationModel->where('status', 'working')->countAllResults();
        $data['done_count'] = $applicationModel->where('status', 'done')->countAllResults();
        $data['rejected_count'] = $applicationModel->where('status', 'rejected')->countAllResults();
        $data['total_applications'] = $applicationModel->countAllResults();

        return view('admin/dashboard', $data);
    }

    // Logout
    public function logout()
    {
        session()->destroy();
        return redirect()->to('/login');
    }
}