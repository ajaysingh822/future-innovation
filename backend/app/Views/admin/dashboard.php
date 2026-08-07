<?= view('layouts/header') ?>

<?= view('layouts/sidebar') ?>

<h2>

    Welcome,
    <?= session()->get('admin_name') ?>

</h2>

<hr>

<div class="row g-3 mb-4">
    <div class="col-md-3">
        <div class="card text-white bg-primary">
            <div class="card-body">
                <h5>Total Applications</h5>
                <h2><?= $total_applications ?? 0 ?></h2>
            </div>
        </div>
    </div>

    <div class="col-md-3">
        <div class="card text-white bg-warning">
            <div class="card-body">
                <h5>Pending</h5>
                <h2><?= $pending_count ?? 0 ?></h2>
            </div>
        </div>
    </div>

    <div class="col-md-3">
        <div class="card text-white bg-info">
            <div class="card-body">
                <h5>Working</h5>
                <h2><?= $working_count ?? 0 ?></h2>
            </div>
        </div>
    </div>

    <div class="col-md-3">
        <div class="card text-white bg-success">
            <div class="card-body">
                <h5>Done</h5>
                <h2><?= $done_count ?? 0 ?></h2>
            </div>
        </div>
    </div>
</div>

<div class="card">

    <div class="card-body">

        <h4>

            Dashboard

        </h4>

        <p>

            Welcome to Job Consultancy Admin Panel.

        </p>

    </div>

</div>

<?= view('layouts/footer') ?>