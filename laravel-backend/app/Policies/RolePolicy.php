<?php

namespace App\Policies;

use App\Models\Role;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class RolePolicy
{
    use HandlesAuthorization;

    public function viewAny(User $authUser): bool
    {
        return $this->isAdmin($authUser);
    }

    public function view(User $authUser, Role $role): bool
    {
        return $this->isAdmin($authUser);
    }

    public function create(User $authUser): bool
    {
        return $this->isAdmin($authUser);
    }

    public function update(User $authUser, Role $role): bool
    {
        return $this->isAdmin($authUser);
    }

    public function delete(User $authUser, Role $role): bool
    {
        return $this->isAdmin($authUser);
    }

    protected function isAdmin(User $user): bool
    {
        return $user->role && in_array(strtolower($user->role->name), ['admin', 'super-admin', 'administrator'], true);
    }
}
