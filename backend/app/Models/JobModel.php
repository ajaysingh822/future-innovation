<?php

namespace App\Models;

use CodeIgniter\Model;

class JobModel extends Model
{
    protected $table = 'jobs';
    protected $primaryKey = 'id';

    protected $returnType = 'array';

    protected $allowedFields = [
        'category_id',
        'title',
        'company_name',
        'state',
        'city',
        'location',
        'salary',
        'experience',
        'qualification',
        'job_type',
        'vacancy',
        'description',
        'skills',
        'company_logo',
        'last_date',
        'is_featured',
        'status'
    ];
}