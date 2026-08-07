<?= view('layouts/header') ?>
<?= view('layouts/sidebar') ?>

<div class="container-fluid">

    <div class="d-flex justify-content-between align-items-center mb-3">
        <h3>Add New Job</h3>

        <a href="<?= base_url('jobs') ?>" class="btn btn-secondary">
            Back
        </a>
    </div>

    <form action="<?= base_url('jobs/store') ?>" method="post" enctype="multipart/form-data">

        <div class="card">

            <div class="card-body">

                <div class="row">

                    <!-- Category -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Category</label>

                        <select name="category_id" class="form-select" required>

                            <option value="">Select Category</option>

                            <?php foreach($categories as $category): ?>

                                <option value="<?= $category['id'] ?>">
                                    <?= $category['name'] ?>
                                </option>

                            <?php endforeach; ?>

                        </select>

                    </div>

                    <!-- Job Title -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Job Title</label>

                        <input
                            type="text"
                            name="title"
                            class="form-control"
                            required>

                    </div>

                    <!-- Company -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Company Name</label>

                        <input
                            type="text"
                            name="company_name"
                            class="form-control">

                    </div>

                    <!-- State -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">State</label>

                        <input
                            type="text"
                            name="state"
                            class="form-control">

                    </div>

                    <!-- City -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">City</label>

                        <input
                            type="text"
                            name="city"
                            class="form-control">

                    </div>

                    <!-- Location -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Location</label>

                        <input
                            type="text"
                            name="location"
                            class="form-control">

                    </div>

                    <!-- Salary -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Salary</label>

                        <input
                            type="text"
                            name="salary"
                            class="form-control">

                    </div>

                    <!-- Experience -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Experience</label>

                        <input
                            type="text"
                            name="experience"
                            class="form-control">

                    </div>

                    <!-- Qualification -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Qualification</label>

                        <input
                            type="text"
                            name="qualification"
                            class="form-control">

                    </div>

                    <!-- Job Type -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Job Type</label>

                        <select
                            name="job_type"
                            class="form-select">

                            <option>Full Time</option>
                            <option>Part Time</option>
                            <option>Internship</option>
                            <option>Remote</option>

                        </select>

                    </div>

                    <!-- Job Image -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Job Image</label>

                        <input
                            type="file"
                            name="company_logo"
                            class="form-control"
                            accept="image/*">

                    </div>

                    <!-- Vacancy -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Vacancy</label>

                        <input
                            type="number"
                            name="vacancy"
                            class="form-control"
                            value="1">

                    </div>

                    <!-- Last Date -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Last Date</label>

                        <input
                            type="date"
                            name="last_date"
                            class="form-control">

                    </div>

                    <!-- Featured -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Featured</label>

                        <select
                            name="is_featured"
                            class="form-select">

                            <option value="0">No</option>

                            <option value="1">Yes</option>

                        </select>

                    </div>

                    <!-- Status -->

                    <div class="col-md-6 mb-3">

                        <label class="form-label">Status</label>

                        <select
                            name="status"
                            class="form-select">

                            <option value="1">Active</option>

                            <option value="0">Inactive</option>

                        </select>

                    </div>

                    <!-- Skills -->

                    <div class="col-md-12 mb-3">

                        <label class="form-label">Skills</label>

                        <textarea
                            name="skills"
                            rows="3"
                            class="form-control"></textarea>

                    </div>

                    <!-- Description -->

                    <div class="col-md-12 mb-3">

                        <label class="form-label">Description</label>

                        <textarea
                            name="description"
                            rows="6"
                            class="form-control"></textarea>

                    </div>

                </div>

            </div>

            <div class="card-footer">

                <button class="btn btn-success">

                    Save Job

                </button>

            </div>

        </div>

    </form>

</div>

<?= view('layouts/footer') ?>