<script lang="ts">
    import { logout, apiSuccessFalse } from "$lib";
    import { addLecturer, addDepartment, addFaculty, editDepartment } from "./api";
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();

    let modalAddDepartment: HTMLDialogElement;
    let modalAddFaculty: HTMLDialogElement;
    let modalAddAccount: HTMLDialogElement;
    let modalEditDepartment: HTMLDialogElement;
    let modalEditFaculty: HTMLDialogElement;
    let modalDeleteDepartment: HTMLDialogElement;
    let modalDeleteFaculty: HTMLDialogElement;

    let selectedDepartment = $state<{
        id: number;
        name: string;
        idFaculty: number | null;
    } | null>(null);
    let selectedFaculty = $state<{ id: number; name: string } | null>(null);

    let newDepartmentName = $state("");
    let newDepartmentFaculty = $state<number | null>(null);
    let newFacultyName = $state("");

    let oldDepartmentName = $state("");
    let oldDepartmentFaculty = $state<number | null>(null);

    let isAddDepartmentValid = $derived(newDepartmentName.trim() !== "");
    let isAddFacultyValid = $derived(newFacultyName.trim() !== "");
    let isEditDepartmentValid = $derived(
        selectedDepartment !== null && 
        newDepartmentName.trim() !== "" &&
        (newDepartmentName.trim() !== oldDepartmentName.trim() || newDepartmentFaculty !== oldDepartmentFaculty)
    );
    let isEditFacultyValid = $derived(
        selectedFaculty !== null && selectedFaculty.name.trim() !== "",
    );

    function openAddDepartmentModal() {
        newDepartmentName = "";
        newDepartmentFaculty = null;
        modalAddDepartment.showModal();
    }

    function openAddFacultyModal() {
        newFacultyName = "";
        modalAddFaculty.showModal();
    }

    function openEditDepartmentModal(department: {
        id: number;
        name: string;
        idFaculty: number | null;
    }) {
        selectedDepartment = { ...department };
        oldDepartmentName = department.name;
        newDepartmentName = department.name;
        oldDepartmentFaculty = department.idFaculty;
        newDepartmentFaculty = department.idFaculty;
        modalEditDepartment.showModal();
    }

    function openEditFacultyModal(faculty: { id: number; name: string }) {
        selectedFaculty = { ...faculty };
        modalEditFaculty.showModal();
    }

    function openDeleteDepartmentModal(department: {
        id: number;
        name: string;
        idFaculty: number | null;
    }) {
        selectedDepartment = { ...department };
        modalDeleteDepartment.showModal();
    }

    function openDeleteFacultyModal(faculty: { id: number; name: string }) {
        selectedFaculty = { ...faculty };
        modalDeleteFaculty.showModal();
    }

    let newAccountFullName = $state("");
    let newAccountLecturerCode = $state("");
    let newAccountPhoneNumber = $state("");
    let newAccountSelectedFaculty = $state<number | null>(null);
    let newAccountSelectedDepartment = $state<number | null>(null);

    let departments = $derived(data.departments);
    let faculties = $derived(data.faculties);

    let fullNameError = $state("");
    let lecturerCodeError = $state("");
    let phoneNumberError = $state("");

    let fullNameTouched = $state(false);
    let lecturerCodeTouched = $state(false);
    let phoneNumberTouched = $state(false);

    function validateFullName(value: string): string {
        const trimmed = value.trim();
        if (trimmed === "") return "Họ và tên không được để trống";
        if (trimmed.length < 4) return "Họ và tên phải có ít nhất 4 ký tự";
        return "";
    }

    function validateLecturerCode(value: string): string {
        const trimmed = value.trim();
        if (trimmed === "") return "Mã giảng viên không được để trống";
        if (trimmed.length < 9) return "Mã giảng viên phải từ 9-11 ký tự";
        if (trimmed.length > 11) return "Mã giảng viên phải từ 9-11 ký tự";
        return "";
    }

    function validatePhoneNumber(value: string): string {
        const trimmed = value.trim();
        if (trimmed === "") return "Số điện thoại không được để trống";
        if (trimmed.length < 10)
            return "Số điện thoại phải có ít nhất 10 ký tự";
        if (trimmed.length > 13) return "Số điện thoại tối đa 13 ký tự";
        return "";
    }

    $effect(() => {
        if (fullNameTouched) {
            fullNameError = validateFullName(newAccountFullName);
        }
    });

    $effect(() => {
        if (lecturerCodeTouched) {
            lecturerCodeError = validateLecturerCode(newAccountLecturerCode);
        }
    });

    $effect(() => {
        if (phoneNumberTouched) {
            phoneNumberError = validatePhoneNumber(newAccountPhoneNumber);
        }
    });

    let isAddAccountFormValid = $derived(
        newAccountFullName.trim() !== "" &&
            newAccountLecturerCode.trim() !== "" &&
            newAccountPhoneNumber.trim() !== "" &&
            newAccountSelectedDepartment !== null &&
            fullNameError === "" &&
            lecturerCodeError === "" &&
            phoneNumberError === "",
    );

    let availableDepartmentsForAccount = $derived(
        departments.filter(
            (d) =>
                d.idFaculty === newAccountSelectedFaculty ||
                d.idFaculty === null,
        ),
    );

    function openAddAccountModal() {
        modalAddAccount.showModal();
    }

    async function handleAddAccount() {
        if (!isAddAccountFormValid || newAccountSelectedDepartment === null)
            return;

        const result = await addLecturer({
            fullName: newAccountFullName,
            lecturerCode: newAccountLecturerCode,
            phoneNumber: newAccountPhoneNumber,
            idDepartment: newAccountSelectedDepartment,
        });

        if (result.success) {
            newAccountFullName = "";
            newAccountLecturerCode = "";
            newAccountPhoneNumber = "";
            newAccountSelectedFaculty = null;
            newAccountSelectedDepartment = null;
            fullNameError = "";
            lecturerCodeError = "";
            phoneNumberError = "";
            fullNameTouched = false;
            lecturerCodeTouched = false;
            phoneNumberTouched = false;
            modalAddAccount.close();
        }
    }

    const HandleLogout = async () => {
        await logout();
    };

    async function handleAddDepartment() {
        if (!isAddDepartmentValid) return;

        const result = await addDepartment({
            name: newDepartmentName,
            idFaculty: newDepartmentFaculty,
        });

        if (result.success) {
            newDepartmentName = "";
            newDepartmentFaculty = null;
            modalAddDepartment.close();
        }
    }

    async function handleAddFaculty() {
        if (!isAddFacultyValid) return;

        const result = await addFaculty(newFacultyName);

        if (result.success) {
            newFacultyName = "";
            modalAddFaculty.close();
        }
    }

    async function handleEditDepartment() {
        if (!isEditDepartmentValid || !selectedDepartment) return;

        const result = await editDepartment({
            oldName: oldDepartmentName,
            newName: newDepartmentName,
            oldIdFaculty: oldDepartmentFaculty,
            newIdFaculty: newDepartmentFaculty,
        });

        if (result.success) {
            modalEditDepartment.close();
        }
    }

    async function handleDeleteDepartment() {
        if (!selectedDepartment) return;

        const result = await editDepartment({
            oldName: selectedDepartment.name,
            newName: "",
            oldIdFaculty: selectedDepartment.idFaculty,
            newIdFaculty: null,
        });

        if (result.success) {
            modalDeleteDepartment.close();
        }
    }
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
                            <button
                                class="btn btn-outline"
                                onclick={openAddAccountModal}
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
                id="tab-tonghop"
                class="peer hidden"
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-4">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Tổng hợp</h2>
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
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div class="form-control">
                                    <button
                                        class="btn btn-primary w-full"
                                        onclick={openAddDepartmentModal}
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
                                <div class="form-control">
                                    <button
                                        class="btn btn-primary w-full"
                                        onclick={openAddFacultyModal}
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
                                            <th>Khoa</th>
                                            <th>Tên đơn vị</th>
                                            <th>Hành động</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {#if departments.length === 0}
                                            <tr>
                                                <td
                                                    colspan="3"
                                                    class="text-center"
                                                    >Chưa có dữ liệu</td
                                                >
                                            </tr>
                                        {:else}
                                            {#each departments as department}
                                                <tr>
                                                    <td>
                                                        {#if department.idFaculty}
                                                            {faculties.find(
                                                                (f) =>
                                                                    f.id ===
                                                                    department.idFaculty,
                                                            )?.name || ""}
                                                        {/if}
                                                    </td>
                                                    <td>{department.name}</td>
                                                    <td>
                                                        <button
                                                            class="btn btn-sm btn-ghost"
                                                            onclick={() =>
                                                                openEditDepartmentModal(
                                                                    department,
                                                                )}>Sửa</button
                                                        >
                                                        <button
                                                            class="btn btn-sm btn-ghost text-error"
                                                            onclick={() =>
                                                                openDeleteDepartmentModal(
                                                                    department,
                                                                )}>Xóa</button
                                                        >
                                                    </td>
                                                </tr>
                                            {/each}
                                        {/if}
                                    </tbody>
                                </table>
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
                    for="tab-tonghop"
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
                    Tổng hợp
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
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        <div class="flex flex-col gap-4">
            <label class="floating-label w-full">
                <span>Tên đơn vị <span class="text-red-500">*</span></span>
                <input
                    type="text"
                    class="input input-bordered w-full"
                    placeholder="Nhập tên đơn vị"
                    bind:value={newDepartmentName}
                />
            </label>
            <label class="floating-label w-full">
                <span>Khoa</span>
                <select
                    class="select select-bordered w-full"
                    bind:value={newDepartmentFaculty}
                >
                    <option value={null}>Không thuộc khoa nào</option>
                    {#each faculties as faculty}
                        <option value={faculty.id}>{faculty.name}</option>
                    {/each}
                </select>
            </label>
        </div>
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button class="btn" onclick={() => apiSuccessFalse.set("")}>Hủy</button>
                    <button
                        type="button"
                        class="btn btn-primary"
                        disabled={!isAddFacultyValid}
                        onclick={handleAddFaculty}>Thêm</button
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
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        <div class="flex flex-col gap-4">
            <label class="floating-label w-full">
                <span>Tên khoa <span class="text-red-500">*</span></span>
                <input
                    type="text"
                    class="input input-bordered w-full"
                    placeholder="Nhập tên khoa"
                    bind:value={newFacultyName}
                />
            </label>
        </div>
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button class="btn" onclick={() => { apiSuccessFalse.set(""); modalAddAccount.close(); }}>Hủy</button>
                    <button
                        type="button"
                        class="btn btn-primary"
                        disabled={!isAddAccountFormValid}
                        onclick={handleAddAccount}>Thêm</button
                    >
                </div>
            </form>
        </div>
    </div>
    <form method="dialog" class="modal-backdrop">
        <button>Đóng</button>
    </form>
</dialog>

<dialog bind:this={modalEditDepartment} class="modal">
    <div class="modal-box">
        <h3 class="font-bold text-lg mb-4">Sửa đơn vị</h3>
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        {#if selectedDepartment}
            <div class="flex flex-col gap-4">
                <label class="floating-label w-full">
                    <span>Tên đơn vị <span class="text-red-500">*</span></span>
                    <input
                        type="text"
                        class="input input-bordered w-full"
                        placeholder="Nhập tên đơn vị"
                        bind:value={newDepartmentName}
                    />
                </label>
                <label class="floating-label w-full">
                    <span>Khoa</span>
                    <select
                        class="select select-bordered w-full"
                        bind:value={newDepartmentFaculty}
                    >
                        <option value={null}>Không thuộc khoa nào</option>
                        {#each faculties as faculty}
                            <option value={faculty.id}>{faculty.name}</option>
                        {/each}
                    </select>
                </label>
                {#if newDepartmentName.trim() === oldDepartmentName.trim() && newDepartmentFaculty === oldDepartmentFaculty}
                    <p class="text-warning text-sm">Vui lòng thay đổi ít nhất một giá trị để lưu</p>
                {/if}
            </div>
        {/if}
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button class="btn" onclick={() => apiSuccessFalse.set("")}>Hủy</button>
                    <button
                        type="button"
                        class="btn btn-primary"
                        disabled={!isEditDepartmentValid}
                        onclick={handleEditDepartment}>Lưu</button
                    >
                </div>
            </form>
        </div>
    </div>
    <form method="dialog" class="modal-backdrop">
        <button>Đóng</button>
    </form>
</dialog>

<dialog bind:this={modalEditFaculty} class="modal">
    <div class="modal-box">
        <h3 class="font-bold text-lg mb-4">Sửa khoa</h3>
        {#if selectedFaculty}
            <div class="flex flex-col gap-4">
                <label class="floating-label w-full">
                    <span>Tên khoa <span class="text-red-500">*</span></span>
                    <input
                        type="text"
                        class="input input-bordered w-full"
                        placeholder="Nhập tên khoa"
                        bind:value={selectedFaculty.name}
                    />
                </label>
            </div>
        {/if}
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button class="btn">Hủy</button>
                    <button
                        type="button"
                        class="btn btn-primary"
                        disabled={!isEditFacultyValid}>Lưu</button
                    >
                </div>
            </form>
        </div>
    </div>
    <form method="dialog" class="modal-backdrop">
        <button>Đóng</button>
    </form>
</dialog>

<dialog bind:this={modalDeleteDepartment} class="modal">
    <div class="modal-box">
        <h3 class="font-bold text-lg mb-4">Xác nhận xóa đơn vị</h3>
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        {#if selectedDepartment}
            <p class="py-4">
                Bạn có chắc chắn muốn xóa đơn vị <strong
                    >{selectedDepartment.name}</strong
                > không?
            </p>
        {/if}
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button class="btn" onclick={() => apiSuccessFalse.set("")}>Hủy</button>
                    <button type="button" class="btn btn-error" onclick={handleDeleteDepartment}>Xóa</button>
                </div>
            </form>
        </div>
    </div>
    <form method="dialog" class="modal-backdrop">
        <button>Đóng</button>
    </form>
</dialog>

<dialog bind:this={modalDeleteFaculty} class="modal">
    <div class="modal-box">
        <h3 class="font-bold text-lg mb-4">Xác nhận xóa khoa</h3>
        {#if selectedFaculty}
            <p class="py-4">
                Bạn có chắc chắn muốn xóa khoa <strong
                    >{selectedFaculty.name}</strong
                > không?
            </p>
        {/if}
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button class="btn">Hủy</button>
                    <button type="button" class="btn btn-error">Xóa</button>
                </div>
            </form>
        </div>
    </div>
    <form method="dialog" class="modal-backdrop">
        <button>Đóng</button>
    </form>
</dialog>

<dialog bind:this={modalAddAccount} class="modal">
    <div class="modal-box">
        <h3 class="font-bold text-lg">Thêm tài khoản giảng viên</h3>
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        <div class="flex flex-col gap-4">
            <div class="w-full">
                <label class="floating-label w-full">
                    <span>Họ và tên <span class="text-red-500">*</span></span>
                    <input
                        type="text"
                        class="input input-bordered w-full"
                        placeholder="Nhập họ và tên đầy đủ"
                        bind:value={newAccountFullName}
                        oninput={() => (fullNameTouched = true)}
                        required
                    />
                </label>
                {#if fullNameError && fullNameTouched}
                    <span class="text-error text-sm">{fullNameError}</span>
                {/if}
            </div>
            <div class="w-full">
                <label class="floating-label w-full">
                    <span
                        >Mã giảng viên <span class="text-red-500">*</span></span
                    >
                    <input
                        type="text"
                        class="input input-bordered w-full"
                        placeholder="Nhập mã giảng viên"
                        bind:value={newAccountLecturerCode}
                        oninput={() => (lecturerCodeTouched = true)}
                        required
                    />
                </label>
                {#if lecturerCodeError && lecturerCodeTouched}
                    <span class="text-error text-sm">{lecturerCodeError}</span>
                {/if}
            </div>
            <div class="w-full">
                <label class="floating-label w-full">
                    <span
                        >Số điện thoại <span class="text-red-500">*</span></span
                    >
                    <input
                        type="text"
                        class="input input-bordered w-full"
                        placeholder="Nhập số điện thoại"
                        bind:value={newAccountPhoneNumber}
                        oninput={() => (phoneNumberTouched = true)}
                        required
                    />
                </label>
                {#if phoneNumberError && phoneNumberTouched}
                    <span class="text-error text-sm">{phoneNumberError}</span>
                {/if}
            </div>
            <label class="floating-label w-full">
                <span>Khoa <span class="text-red-500">*</span></span>
                <select
                    class="select select-bordered w-full"
                    bind:value={newAccountSelectedFaculty}
                    required
                >
                    <option value={null}>Chọn khoa</option>
                    {#each faculties as faculty}
                        <option value={faculty.id}>{faculty.name}</option>
                    {/each}
                </select>
            </label>
            <label class="floating-label w-full">
                <span>Đơn vị <span class="text-red-500">*</span></span>
                <select
                    class="select select-bordered w-full"
                    bind:value={newAccountSelectedDepartment}
                    required
                >
                    <option value={null}>Chọn đơn vị</option>
                    {#each availableDepartmentsForAccount as department}
                        <option value={department.id}>{department.name}</option>
                    {/each}
                </select>
            </label>
        </div>
        <div class="modal-action">
            <form method="dialog">
                <div class="flex gap-2">
                    <button class="btn" onclick={() => modalAddAccount.close()}
                        >Hủy</button
                    >
                    <button
                        type="button"
                        class="btn btn-primary"
                        disabled={!isAddAccountFormValid}
                        onclick={handleAddAccount}>Thêm</button
                    >
                </div>
            </form>
        </div>
    </div>
    <form method="dialog" class="modal-backdrop">
        <button>Đóng</button>
    </form>
</dialog>
