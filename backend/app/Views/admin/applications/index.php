<?= view('layouts/header') ?>
<?= view('layouts/sidebar') ?>

<div class="container-fluid">

    <div class="d-flex justify-content-between align-items-center mb-3">
        <h3>Applications</h3>
    </div>

    <?php if(session()->getFlashdata('success')) : ?>

    <div class="alert alert-success">
        <?= session()->getFlashdata('success') ?>
    </div>

    <?php endif; ?>

    <?php if(session()->getFlashdata('error')) : ?>

    <div class="alert alert-danger">
        <?= session()->getFlashdata('error') ?>
    </div>

    <?php endif; ?>

    <div class="card">

        <div class="card-body table-responsive">

            <table class="table table-bordered table-striped align-middle">

                <thead class="table-dark">

                    <tr>
                        <th>ID</th>
                        <th>Job</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                <?php if(!empty($applications)) : ?>

                    <?php foreach($applications as $application) : ?>

                    <tr>
                        <td><?= $application['id'] ?></td>
                        <td><?= $application['job_title'] ?></td>
                        <td><?= $application['name'] ?></td>
                        <td><?= $application['email'] ?></td>
                        <td><?= $application['phone'] ?></td>
                        <td>
                            <span class="badge bg-info text-dark text-capitalize">
                                <?= $application['status'] ?>
                            </span>
                        </td>
                        <td>
                            <a href="<?= base_url('applications/view/'.$application['id']) ?>" class="btn btn-primary btn-sm">
                                View
                            </a>
                        </td>
                    </tr>

                    <?php endforeach; ?>

                <?php else : ?>

                    <tr>
                        <td colspan="7" class="text-center">No Applications Found</td>
                    </tr>

                <?php endif; ?>

                </tbody>

            </table>

        </div>

    </div>

</div>

<?= view('layouts/footer') ?>