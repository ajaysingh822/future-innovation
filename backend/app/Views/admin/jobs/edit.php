<?= view('layouts/header') ?>
<?= view('layouts/sidebar') ?>

<div class="container-fluid">

    <div class="d-flex justify-content-between align-items-center mb-3">
        <h3>Edit Job</h3>

        <a href="<?= base_url('jobs') ?>" class="btn btn-secondary">
            Back
        </a>
    </div>

    <form action="<?= base_url('jobs/update/'.$job['id']) ?>" method="post" enctype="multipart/form-data">

        <div class="card">

            <div class="card-body">

                <div class="row">

                    <!-- Category -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Category</label>

                        <select name="category_id" class="form-select" required>

                            <?php foreach($categories as $category): ?>

                                <option value="<?= $category['id'] ?>"
                                    <?= ($job['category_id'] == $category['id']) ? 'selected' : '' ?>>

                                    <?= $category['name'] ?>

                                </option>

                            <?php endforeach; ?>

                        </select>

                    </div>

                    <!-- Job Title -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Job Title</label>

                        <input type="text"
                               name="title"
                               class="form-control"
                               value="<?= $job['title'] ?>"
                               required>

                    </div>

                    <!-- Company -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Company Name</label>

                        <input type="text"
                               name="company_name"
                               class="form-control"
                               value="<?= $job['company_name'] ?>">

                    </div>

                    <!-- Job Image -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Job Image</label>

                        <input type="file"
                               name="company_logo"
                               class="form-control"
                               accept="image/*">

                    </div>

                    <?php if(!empty($job['company_logo'])): ?>

                    <div class="col-md-6 mb-3">
                        <label class="form-label">Current Image</label>
                        <div>
                            <img src="<?= base_url('uploads/company/'.$job['company_logo']) ?>"
                                 class="img-fluid rounded"
                                 style="max-height: 120px;" />
                        </div>
                    </div>

                    <?php endif; ?>

                    <!-- State -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">State</label>

                        <input type="text"
                               name="state"
                               class="form-control"
                               value="<?= $job['state'] ?>">

                    </div>

                    <!-- City -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">City</label>

                        <input type="text"
                               name="city"
                               class="form-control"
                               value="<?= $job['city'] ?>">

                    </div>

                    <!-- Location -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Location</label>

                        <input type="text"
                               name="location"
                               class="form-control"
                               value="<?= $job['location'] ?>">

                    </div>

                    <!-- Salary -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Salary</label>

                        <input type="text"
                               name="salary"
                               class="form-control"
                               value="<?= $job['salary'] ?>">

                    </div>

                    <!-- Experience -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Experience</label>

                        <input type="text"
                               name="experience"
                               class="form-control"
                               value="<?= $job['experience'] ?>">

                    </div>

                    <!-- Qualification -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Qualification</label>

                        <input type="text"
                               name="qualification"
                               class="form-control"
                               value="<?= $job['qualification'] ?>">

                    </div>

                    <!-- Job Type -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Job Type</label>

                        <select name="job_type" class="form-select">

                            <option value="Full Time" <?= $job['job_type']=="Full Time" ? 'selected' : '' ?>>Full Time</option>

                            <option value="Part Time" <?= $job['job_type']=="Part Time" ? 'selected' : '' ?>>Part Time</option>

                            <option value="Internship" <?= $job['job_type']=="Internship" ? 'selected' : '' ?>>Internship</option>

                            <option value="Remote" <?= $job['job_type']=="Remote" ? 'selected' : '' ?>>Remote</option>

                        </select>

                    </div>

                    <!-- Vacancy -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Vacancy</label>

                        <input type="number"
                               name="vacancy"
                               class="form-control"
                               value="<?= $job['vacancy'] ?>">

                    </div>

                    <!-- Last Date -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Last Date</label>

                        <input type="date"
                               name="last_date"
                               class="form-control"
                               value="<?= $job['last_date'] ?>">

                    </div>

                    <!-- Featured -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Featured</label>

                        <select name="is_featured" class="form-select">

                            <option value="0" <?= $job['is_featured']==0 ? 'selected' : '' ?>>No</option>

                            <option value="1" <?= $job['is_featured']==1 ? 'selected' : '' ?>>Yes</option>

                        </select>

                    </div>

                    <!-- Status -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Status</label>

                        <select name="status" class="form-select">

                            <option value="1" <?= $job['status']==1 ? 'selected' : '' ?>>Active</option>

                            <option value="0" <?= $job['status']==0 ? 'selected' : '' ?>>Inactive</option>

                        </select>

                    </div>

                    <!-- Skills -->

                    <div class="col-md-12 mb-3">

                        <label class="form-label">Skills</label>

                        <textarea name="skills"
                                  rows="3"
                                  class="form-control"><?= $job['skills'] ?></textarea>

                    </div>

                    <!-- Description -->

                    <div class="col-md-12 mb-3">

                        <label class="form-label">Description</label>

                        <textarea name="description"
                                  rows="6"
                                  class="form-control"><?= $job['description'] ?></textarea>

                    </div>

                </div>

            </div>

            <div class="card-footer">

                <button class="btn btn-primary">

                    Update Job

                </button>

            </div>

        </div>

    </form>

</div>

<?= view('layouts/footer') ?>