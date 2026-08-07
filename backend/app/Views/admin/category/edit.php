<?= view('layouts/header') ?>
<?= view('layouts/sidebar') ?>

<h3>Edit Category</h3>

<form action="<?= base_url('categories/update/'.$category['id']) ?>" method="post">

    <div class="mb-3">

        <label>Category Name</label>

        <input
            type="text"
            name="name"
            class="form-control"
            value="<?= $category['name'] ?>"
            required>

    </div>

    <div class="mb-3">

        <label>Status</label>

        <select
            name="status"
            class="form-select">

            <option value="1" <?= $category['status']==1?'selected':'' ?>>
                Active
            </option>

            <option value="0" <?= $category['status']==0?'selected':'' ?>>
                Inactive
            </option>

        </select>

    </div>

    <button class="btn btn-primary">

        Update

    </button>

    <a href="<?= base_url('categories') ?>" class="btn btn-secondary">

        Back

    </a>

</form>

<?= view('layouts/footer') ?>