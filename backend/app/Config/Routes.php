<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */

$routes->get('/', 'Home::index');

$routes->setAutoRoute(false);

/*
|--------------------------------------------------------------------------
| Admin Authentication
|--------------------------------------------------------------------------
*/

$routes->get('/login', 'Admin::login');
$routes->post('/login-check', 'Admin::loginCheck');
$routes->get('/logout', 'Admin::logout');
$routes->get('/dashboard', 'Admin::dashboard');

/*
|--------------------------------------------------------------------------
| Category Routes
|--------------------------------------------------------------------------
*/

$routes->get('/categories', 'Category::index');
$routes->get('/categories/create', 'Category::create');
$routes->post('/categories/store', 'Category::store');
$routes->get('/categories/edit/(:num)', 'Category::edit/$1');
$routes->post('/categories/update/(:num)', 'Category::update/$1');
$routes->get('/categories/delete/(:num)', 'Category::delete/$1');

/*
|--------------------------------------------------------------------------
| Job Routes (Admin)
|--------------------------------------------------------------------------
*/

$routes->get('/jobs', 'Job::index');
$routes->get('/jobs/create', 'Job::create');
$routes->post('/jobs/store', 'Job::store');
$routes->get('/jobs/edit/(:num)', 'Job::edit/$1');
$routes->post('/jobs/update/(:num)', 'Job::update/$1');
$routes->get('/jobs/delete/(:num)', 'Job::delete/$1');

/*
|--------------------------------------------------------------------------
| Application Requests (Admin)
|--------------------------------------------------------------------------
*/

$routes->get('/applications', 'Application::index');
$routes->get('/applications/view/(:num)', 'Application::view/$1');
$routes->post('/applications/status/(:num)', 'Application::updateStatus/$1');

/*
|--------------------------------------------------------------------------
| Frontend API
|--------------------------------------------------------------------------
*/

$routes->get('/api/jobs', 'Api\JobApi::index');
$routes->get('/api/jobs/(:num)', 'Api\JobApi::show/$1');
$routes->get('/api/job-filters', 'Api\JobFilterApi::index');
$routes->post('/api/applications', 'Api\ApplicationApi::store');