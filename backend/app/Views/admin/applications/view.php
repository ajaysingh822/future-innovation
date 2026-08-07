<?= view('layouts/header') ?>
<?= view('layouts/sidebar') ?>

<div class="container-fluid">

    <div class="d-flex justify-content-between align-items-center mb-3">
        <h3>Application Details</h3>

        <a href="<?= base_url('applications') ?>" class="btn btn-secondary">Back</a>
    </div>

    <div class="card">
        <div class="card-body">
            <div class="row">
                <div class="col-md-4">
                    <h5>Job</h5>
                    <p><?= $application['job_title'] ?></p>

                    <?php if(!empty($application['company_logo'])): ?>
                        <img src="<?= base_url('uploads/company/'.$application['company_logo']) ?>" class="img-fluid rounded mb-4" />
                    <?php endif; ?>

                    <h5>Company</h5>
                    <p><?= $application['company_name'] ?></p>
                </div>

                <div class="col-md-8">
                    <h5>Applicant</h5>
                    <p><strong>Name:</strong> <?= $application['name'] ?></p>
                    <p><strong>Email:</strong> <?= $application['email'] ?></p>
                    <p><strong>Phone:</strong> <?= $application['phone'] ?></p>
                    <p><strong>Message:</strong><br><?= nl2br(esc($application['message'])) ?></p>

                    <form action="<?= base_url('applications/status/'.$application['id']) ?>" method="post" class="mt-4">
                        <div class="mb-3">
                            <label class="form-label">Status</label>
                            <select name="status" class="form-select">
                                <option value="pending" <?= $application['status'] == 'pending' ? 'selected' : '' ?>>Pending</option>
                                <option value="working" <?= $application['status'] == 'working' ? 'selected' : '' ?>>Working</option>
                                <option value="done" <?= $application['status'] == 'done' ? 'selected' : '' ?>>Done</option>
                                <option value="rejected" <?= $application['status'] == 'rejected' ? 'selected' : '' ?>>Rejected</option>
                            </select>
                        </div>
                        <button class="btn btn-success">Update Status</button>
                    </form>
                </div>
            </div>
        </div>
    </div>

</div>

<?= view('layouts/footer') ?>