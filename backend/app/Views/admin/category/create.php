<?= view('layouts/header') ?>
<?= view('layouts/sidebar') ?>

<h3>Add Category</h3>

<form action="<?= base_url('categories/store') ?>" method="post">

    <div class="mb-3">

        <label>Category Name</label>

        <input
            type="text"
            name="name"
            class="form-control"
            required>

    </div>

    <div class="mb-3">

        <label>Status</label>

        <select
            name="status"
            class="form-select">

            <option value="1">Active</option>

            <option value="0">Inactive</option>

        </select>

    </div>

    <button class="btn btn-success">

        Save Category

    </button>

    <a href="<?= base_url('categories') ?>" class="btn btn-secondary">

        Back

    </a>

</form>

<?= view('layouts/footer') ?>