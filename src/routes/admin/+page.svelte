<script lang="ts">
    import { logout } from "$lib";

    type Department = {
        id: string;
        name: string;
        faculty: string;
    };

    type Faculty = {
        id: string;
        name: string;
    };

    let modalAddDepartment: HTMLDialogElement;
    let modalAddFaculty: HTMLDialogElement;

    let searchKeyword = $state("");
    let searchFacultyKeyword = $state("");
    let selectedFaculty = $state("all");
    let newDepartmentName = $state("");
    let newDepartmentFaculty = $state("");
    let newFacultyName = $state("");

    let departments = $state<Department[]>([
        { id: "1", name: "Phòng Công nghệ thông tin", faculty: "Khoa CNTT" },
        {
            id: "2",
            name: "Phòng Nghiên cứu và Phát triển",
            faculty: "Khoa CNTT",
        },
        { id: "3", name: "Phòng Kế toán", faculty: "Khoa Kinh tế" },
    ]);

    let faculties = $state<Faculty[]>([
        { id: "1", name: "Khoa CNTT" },
        { id: "2", name: "Khoa Kinh tế" },
        { id: "3", name: "Khoa Ngoại ngữ" },
    ]);

    let departmentPage = $state(1);
    let facultyPage = $state(1);
    const itemsPerPage = 10;

    let filteredDepartments = $derived(
        departments.filter(
            (d) =>
                (selectedFaculty === "all" || d.faculty === selectedFaculty) &&
                d.name.toLowerCase().includes(searchKeyword.toLowerCase()),
        ),
    );

    let filteredFaculties = $derived(
        faculties.filter((f) =>
            f.name.toLowerCase().includes(searchFacultyKeyword.toLowerCase()),
        ),
    );

    let paginatedDepartments = $derived(
        filteredDepartments.slice(
            (departmentPage - 1) * itemsPerPage,
            departmentPage * itemsPerPage,
        ),
    );

    let paginatedFaculties = $derived(
        filteredFaculties.slice(
            (facultyPage - 1) * itemsPerPage,
            facultyPage * itemsPerPage,
        ),
    );

    let totalDepartmentPages = $derived(
        Math.ceil(filteredDepartments.length / itemsPerPage),
    );
    let totalFacultyPages = $derived(
        Math.ceil(filteredFaculties.length / itemsPerPage),
    );

    function addDepartment() {
        if (newDepartmentName && newDepartmentFaculty) {
            departments = [
                ...departments,
                {
                    id: (departments.length + 1).toString(),
                    name: newDepartmentName,
                    faculty: newDepartmentFaculty,
                },
            ];
            newDepartmentName = "";
            newDepartmentFaculty = "";
            modalAddDepartment.close();
        }
    }

    function addFaculty() {
        if (newFacultyName) {
            faculties = [
                ...faculties,
                {
                    id: (faculties.length + 1).toString(),
                    name: newFacultyName,
                },
            ];
            newFacultyName = "";
            modalAddFaculty.close();
        }
    }

    function deleteDepartment(id: string) {
        departments = departments.filter((dept) => dept.id !== id);
    }

    function deleteFaculty(id: string) {
        faculties = faculties.filter((faculty) => faculty.id !== id);
    }

    const HandleLogout = async () => {
        await logout();
    };
</script>

<div class="drawer lg:drawer-open">
    <input id="admin-drawer" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content">
        <div>
            <input
                type="radio"
                name="admin_tabs"
                id="tab-account"
                class="peer hidden"
                checked
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-4">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Tác vụ</h2>
                    <label
                        for="admin-drawer"
                        class="btn btn-ghost btn-sm"
                        aria-label="Mở tab"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-5 h-5"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        </svg>
                    </label>
                </div>
                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <div class="grid grid-cols-1 gap-4">
                            <button class="btn btn-outline"
                                >Thêm tài khoản</button
                            >
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <input
                type="radio"
                name="admin_tabs"
                id="tab-donvi"
                class="peer hidden"
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-4">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Đơn vị</h2>
                    <label
                        for="admin-drawer"
                        class="btn btn-ghost btn-sm"
                        aria-label="Mở tab"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-5 h-5"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        </svg>
                    </label>
                </div>

                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <div class="flex flex-col gap-4">
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div class="form-control">
                                    <label
                                        class="input input-bordered flex items-center gap-2 w-full"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            class="w-5 h-5 opacity-70"
                                        >
                                            <path
                                                fill-rule="evenodd"
                                                d="M10.5 3.75a6.75 6.75 0 1 0 4.21 12.036l4.252 4.253a.75.75 0 1 0 1.06-1.06l-4.253-4.252A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z"
                                                clip-rule="evenodd"
                                            />
                                        </svg>
                                        <input
                                            type="text"
                                            class="grow"
                                            placeholder="Tìm kiếm đơn vị"
                                            bind:value={searchKeyword}
                                        />
                                    </label>
                                </div>
                                <div class="form-control">
                                    <select
                                        class="select select-bordered w-full"
                                        bind:value={selectedFaculty}
                                    >
                                        <option value="all">Khoa: Tất cả</option
                                        >
                                        {#each faculties as faculty}
                                            <option value={faculty.name}
                                                >{faculty.name}</option
                                            >
                                        {/each}
                                    </select>
                                </div>
                                <div class="form-control">
                                    <button
                                        class="btn btn-primary w-full"
                                        onclick={() =>
                                            modalAddDepartment.showModal()}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            class="w-5 h-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                stroke-width="2"
                                                d="M12 4v16m8-8H4"
                                            />
                                        </svg>
                                        Thêm đơn vị
                                    </button>
                                </div>
                            </div>

                            <div class="overflow-x-auto">
                                <table class="table">
                                    <thead>
                                        <tr>
                                            <th>Tên đơn vị</th>
                                            <th>Khoa</th>
                                            <th>Hành động</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {#each paginatedDepartments as dept}
                                            <tr>
                                                <td>{dept.name}</td>
                                                <td>{dept.faculty}</td>
                                                <td>
                                                    <button
                                                        class="btn btn-ghost btn-sm text-red-500 hover:text-red-700"
                                                        onclick={() =>
                                                            deleteDepartment(
                                                                dept.id,
                                                            )}
                                                        aria-label="Xóa đơn vị"
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            class="w-5 h-5"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                        >
                                                            <path
                                                                stroke-linecap="round"
                                                                stroke-linejoin="round"
                                                                stroke-width="2"
                                                                d="M6 18L18 6M6 6l12 12"
                                                            />
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        {/each}
                                    </tbody>
                                </table>
                                {#if totalDepartmentPages > 1}
                                    <div
                                        class="flex justify-center items-center gap-2 mt-4"
                                    >
                                        <button
                                            class="btn btn-sm"
                                            disabled={departmentPage === 1}
                                            onclick={() => departmentPage--}
                                            >«</button
                                        >
                                        <span
                                            >{departmentPage} / {totalDepartmentPages}</span
                                        >
                                        <button
                                            class="btn btn-sm"
                                            disabled={departmentPage ===
                                                totalDepartmentPages}
                                            onclick={() => departmentPage++}
                                            >»</button
                                        >
                                    </div>
                                {/if}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <input
                type="radio"
                name="admin_tabs"
                id="tab-khoa"
                class="peer hidden"
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-4">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Khoa</h2>
                    <label
                        for="admin-drawer"
                        class="btn btn-ghost btn-sm"
                        aria-label="Mở tab"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-5 h-5"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        </svg>
                    </label>
                </div>

                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <div class="flex flex-col gap-4">
                            <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                                <div class="form-control">
                                    <label
                                        class="input input-bordered flex items-center gap-2 w-full"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            class="w-5 h-5 opacity-70"
                                        >
                                            <path
                                                fill-rule="evenodd"
                                                d="M10.5 3.75a6.75 6.75 0 1 0 4.21 12.036l4.252 4.253a.75.75 0 1 0 1.06-1.06l-4.253-4.252A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z"
                                                clip-rule="evenodd"
                                            />
                                        </svg>
                                        <input
                                            type="text"
                                            class="grow"
                                            placeholder="Tìm kiếm khoa"
                                            bind:value={searchFacultyKeyword}
                                        />
                                    </label>
                                </div>
                                <div class="form-control">
                                    <button
                                        class="btn btn-primary w-full"
                                        onclick={() =>
                                            modalAddFaculty.showModal()}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            class="w-5 h-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                stroke-width="2"
                                                d="M12 4v16m8-8H4"
                                            />
                                        </svg>
                                        Thêm khoa
                                    </button>
                                </div>
                            </div>

                            <div class="overflow-x-auto">
                                <table class="table">
                                    <thead>
                                            <tr>
                                                <th>Tên khoa</th>
                                                <th>Hành động</th>
                                            </tr>
                                    </thead>
                                    <tbody>
                                        {#each paginatedFaculties as faculty}
                                            <tr>
                                                <td>{faculty.name}</td>
                                                <td>
                                                    <button
                                                        class="btn btn-ghost btn-sm text-red-500 hover:text-red-700"
                                                        onclick={() =>
                                                            deleteFaculty(
                                                                faculty.id,
                                                            )}
                                                        aria-label="Xóa khoa"
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            class="w-5 h-5"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                        >
                                                            <path
                                                                stroke-linecap="round"
                                                                stroke-linejoin="round"
                                                                stroke-width="2"
                                                                d="M6 18L18 6M6 6l12 12"
                                                            />
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        {/each}
                                    </tbody>
                                </table>
                                {#if totalFacultyPages > 1}
                                    <div
                                        class="flex justify-center items-center gap-2 mt-4"
                                    >
                                        <button
                                            class="btn btn-sm"
                                            disabled={facultyPage === 1}
                                            onclick={() => facultyPage--}
                                            >«</button
                                        >
                                        <span
                                            >{facultyPage} / {totalFacultyPages}</span
                                        >
                                        <button
                                            class="btn btn-sm"
                                            disabled={facultyPage ===
                                                totalFacultyPages}
                                            onclick={() => facultyPage++}
                                            >»</button
                                        >
                                    </div>
                                {/if}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="drawer-side">
        <label for="admin-drawer" class="drawer-overlay"></label>
        <ul
            class="menu bg-base-200 text-base-content min-h-full w-80 p-4 h-full flex flex-col"
        >
            <li>
                <label
                    for="tab-account"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="w-5 h-5"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                        />
                    </svg>
                    Tác vụ
                </label>
            </li>
            <li>
                <label
                    for="tab-donvi"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        />
                    </svg>
                    Đơn vị
                </label>
            </li>
            <li>
                <label
                    for="tab-khoa"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
                        />
                    </svg>
                    Khoa
                </label>
            </li>

            <li class="mt-auto">
                <button
                    type="button"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-600 hover:text-red-700"
                    onclick={HandleLogout}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        class="w-6 h-6"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
                        />
                    </svg> Đăng xuất
                </button>
            </li>
        </ul>
    </div>
</div>

<dialog bind:this={modalAddDepartment} class="modal">
    <div class="modal-box">
        <h3 class="font-bold text-lg mb-4">Thêm đơn vị mới</h3>
        <div class="flex flex-col gap-4">
            <div class="form-control w-full">
                <label class="label" for="department-name">
                    <span class="label-text">Tên đơn vị</span>
                </label>
                <input
                    id="department-name"
                    type="text"
                    class="input input-bordered w-full"
                    placeholder="Nhập tên đơn vị"
                    bind:value={newDepartmentName}
                />
            </div>
            <div class="form-control w-full">
                <label class="label" for="department-faculty">
                    <span class="label-text">Khoa</span>
                </label>
                <select
                    id="department-faculty"
                    class="select select-bordered w-full"
                    bind:value={newDepartmentFaculty}
                >
                    <option disabled selected value="">Chọn khoa</option>
                    {#each faculties as faculty}
                        <option value={faculty.name}>{faculty.name}</option>
                    {/each}
                </select>
            </div>
        </div>
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button
                        class="btn"
                        onclick={() => modalAddDepartment.close()}>Hủy</button
                    >
                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick={addDepartment}>Thêm</button
                    >
                </div>
            </form>
        </div>
    </div>
    <form method="dialog" class="modal-backdrop">
        <button>Đóng</button>
    </form>
</dialog>

<dialog bind:this={modalAddFaculty} class="modal">
    <div class="modal-box">
        <h3 class="font-bold text-lg mb-4">Thêm khoa mới</h3>
        <div class="flex flex-col gap-4">
            <div class="form-control w-full">
                <label class="label" for="faculty-name">
                    <span class="label-text">Tên khoa</span>
                </label>
                <input
                    id="faculty-name"
                    type="text"
                    class="input input-bordered w-full"
                    placeholder="Nhập tên khoa"
                    bind:value={newFacultyName}
                />
            </div>
        </div>
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button class="btn" onclick={() => modalAddFaculty.close()}
                        >Hủy</button
                    >
                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick={addFaculty}>Thêm</button
                    >
                </div>
            </form>
        </div>
    </div>
    <form method="dialog" class="modal-backdrop">
        <button>Đóng</button>
    </form>
</dialog>
