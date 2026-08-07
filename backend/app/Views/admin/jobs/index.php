<?= view('layouts/header') ?>
<?= view('layouts/sidebar') ?>

<div class="d-flex justify-content-between align-items-center mb-3">

    <h3>Jobs List</h3>

    <a href="<?= base_url('jobs/create') ?>" class="btn btn-primary">
        Add Job
    </a>

</div>

<?php if(session()->getFlashdata('success')) : ?>

<div class="alert alert-success">
    <?= session()->getFlashdata('success') ?>
</div>

<?php endif; ?>

<div class="card">

    <div class="card-body table-responsive">

        <table class="table table-bordered table-striped align-middle">

            <thead class="table-dark">

                <tr>

                    <th>ID</th>

                    <th>Image</th>

                    <th>Category</th>

                    <th>Job Title</th>

                    <th>Company</th>

                    <th>Location</th>

                    <th>Salary</th>

                    <th>Job Type</th>

                    <th>Status</th>

                    <th width="180">Action</th>

                </tr>

            </thead>

            <tbody>

            <?php if(!empty($jobs)) : ?>

                <?php foreach($jobs as $job) : ?>

                <tr>

                    <td><?= $job['id'] ?></td>

                    <td>
                        <?php if(!empty($job['company_logo'])): ?>
                            <img src="<?= base_url('uploads/company/'.$job['company_logo']) ?>"
                                 width="60"
                                 class="rounded" />
                        <?php else: ?>
                            -
                        <?php endif; ?>
                    </td>

                    <td><?= $job['category_name'] ?></td>

                    <td><?= $job['title'] ?></td>

                    <td><?= $job['company_name'] ?></td>

                    <td><?= $job['city'] ?>, <?= $job['state'] ?></td>

                    <td><?= $job['salary'] ?></td>

                    <td><?= $job['job_type'] ?></td>

                    <td>

                        <?php if($job['status']==1): ?>

                            <span class="badge bg-success">
                                Active
                            </span>

                        <?php else: ?>

                            <span class="badge bg-danger">
                                Inactive
                            </span>

                        <?php endif; ?>

                    </td>

                    <td>

                        <a href="<?= base_url('jobs/edit/'.$job['id']) ?>"
                           class="btn btn-warning btn-sm">

                            Edit

                        </a>

                        <a href="<?= base_url('jobs/delete/'.$job['id']) ?>"
                           onclick="return confirm('Delete this job?')"
                           class="btn btn-danger btn-sm">

                            Delete

                        </a>

                    </td>

                </tr>

                <?php endforeach; ?>

            <?php else : ?>

                <tr>

                    <td colspan="9" class="text-center">

                        No Jobs Found

                    </td>

                </tr>

            <?php endif; ?>

            </tbody>

        </table>

    </div>

</div>

<?= view('layouts/footer') ?>