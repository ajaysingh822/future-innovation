<?= view('layouts/header') ?>
<?= view('layouts/sidebar') ?>

<div class="d-flex justify-content-between align-items-center mb-3">

    <h3>Categories</h3>

    <a href="<?= base_url('categories/create') ?>" class="btn btn-primary">
        Add Category
    </a>

</div>

<?php if(session()->getFlashdata('success')) : ?>

<div class="alert alert-success">
    <?= session()->getFlashdata('success') ?>
</div>

<?php endif; ?>

<table class="table table-bordered table-striped">

    <thead class="table-dark">

        <tr>

            <th>ID</th>
            <th>Name</th>
            <th>Slug</th>
            <th>Status</th>
            <th width="180">Action</th>

        </tr>

    </thead>

    <tbody>

    <?php if(!empty($categories)) : ?>

        <?php foreach($categories as $row) : ?>

        <tr>

            <td><?= $row['id'] ?></td>

            <td><?= $row['name'] ?></td>

            <td><?= $row['slug'] ?></td>

            <td>

                <?= $row['status'] ? 'Active' : 'Inactive' ?>

            </td>

            <td>

                <a href="<?= base_url('categories/edit/'.$row['id']) ?>" class="btn btn-warning btn-sm">
                    Edit
                </a>

                <a href="<?= base_url('categories/delete/'.$row['id']) ?>"
                   onclick="return confirm('Delete this category?')"
                   class="btn btn-danger btn-sm">

                    Delete

                </a>

            </td>

        </tr>

        <?php endforeach; ?>

    <?php else : ?>

        <tr>

            <td colspan="5" class="text-center">

                No Category Found

            </td>

        </tr>

    <?php endif; ?>

    </tbody>

</table>

<?= view('layouts/footer') ?>