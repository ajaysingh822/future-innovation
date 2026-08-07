<?php

namespace App\Controllers;

use App\Models\CategoryModel;

class Category extends BaseController
{
    protected $category;

    public function __construct()
    {
        $this->category = new CategoryModel();
    }

    // Category List
    public function index()
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        $data['categories'] = $this->category
            ->orderBy('id', 'DESC')
            ->findAll();

        return view('admin/category/index', $data);
    }

    // Add Category Form
    public function create()
    {
        if (!session()->get('isLoggedIn')) {
            return redirect()->to('/login');
        }

        return view('admin/category/create');
    }

    // Save Category
    public function store()
    {
        $name = trim($this->request->getPost('name'));

        $this->category->save([
            'name'   => $name,
            'slug'   => url_title($name, '-', true),
            'status' => $this->request->getPost('status')
        ]);

        return redirect()->to('/categories')
            ->with('success', 'Category Added Successfully');
    }

    // Edit Form
    public function edit($id)
    {
        $data['category'] = $this->category->find($id);

        return view('admin/category/edit', $data);
    }

    // Update Category
    public function update($id)
    {
        $name = trim($this->request->getPost('name'));

        $this->category->update($id, [
            'name'   => $name,
            'slug'   => url_title($name, '-', true),
            'status' => $this->request->getPost('status')
        ]);

        return redirect()->to('/categories')
            ->with('success', 'Category Updated Successfully');
    }

    // Delete Category
    public function delete($id)
    {
        $this->category->delete($id);

        return redirect()->to('/categories')
            ->with('success', 'Category Deleted Successfully');
    }
}