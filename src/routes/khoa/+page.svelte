<script lang="ts">
    import "../../app.css";
    import {APILogout} from '$lib'; 

    const Logout = async () =>{
        await APILogout();
    }

    type Student = {
        id: string;
        name: string;
        studentCode: string;
        avatarUrl: string;
        faculty: string;
        batch: string;
        year: number;
        status: "active" | "paused";
        hoursThisMonth: number;
        hoursTotal: number;
        unit: string;
    };

    type Unit = {
        id: string;
        name: string;
        studentCount: number;
        activeCount: number;
        pausedCount: number;
    };

    let students: Student[] = [
        {
            id: "s1",
            name: "Nguyễn Văn A",
            studentCode: "221234",
            avatarUrl: "https://i.pravatar.cc/160?img=12",
            faculty: "Công nghệ thông tin",
            batch: "2025-06",
            year: 4,
            status: "active",
            hoursThisMonth: 72,
            hoursTotal: 320,
            unit: "XXX"
        },
        {
            id: "s2",
            name: "Trần Thị B",
            studentCode: "221567",
            avatarUrl: "https://i.pravatar.cc/160?img=32",
            faculty: "XXX",
            batch: "2025-07",
            year: 3,
            status: "active",
            hoursThisMonth: 64,
            hoursTotal: 280,
            unit: "XXX"
        },
        {
            id: "s3",
            name: "Lê Văn C",
            studentCode: "221890",
            avatarUrl: "https://i.pravatar.cc/160?img=8",
            faculty: "XXX",
            batch: "2025-06",
            year: 4,
            status: "paused",
            hoursThisMonth: 10,
            hoursTotal: 190,
            unit: "XXX"
        },
        {
            id: "s4",
            name: "Phạm Thị D",
            studentCode: "221345",
            avatarUrl: "https://i.pravatar.cc/160?img=15",
            faculty: "XXX",
            batch: "2025-07",
            year: 3,
            status: "active",
            hoursThisMonth: 80,
            hoursTotal: 350,
            unit: "XXX"
        },
        {
            id: "s5",
            name: "Hoàng Văn E",
            studentCode: "221678",
            avatarUrl: "https://i.pravatar.cc/160?img=25",
            faculty: "XXX",
            batch: "2025-06",
            year: 4,
            status: "active",
            hoursThisMonth: 75,
            hoursTotal: 300,
            unit: "XXX"
        }
    ];

    let units: Unit[] = [
        {
            id: "u1",
            name: "XXX",
            studentCount: 2,
            activeCount: 2,
            pausedCount: 0
        },
        {
            id: "u2",
            name: "XXX",
            studentCount: 2,
            activeCount: 1,
            pausedCount: 1
        },
        {
            id: "u3",
            name: "XXX",
            studentCount: 1,
            activeCount: 1,
            pausedCount: 0
        }
    ];

    // Filters state
    let searchTerm: string = "";
    let selectedUnit: string = "Tất cả";
    let selectedStatus: string = "Tất cả";
    let selectedFaculty: string = "Tất cả";

    $: unitOptions = ["Tất cả", ...Array.from(new Set(students.map((s) => s.unit)))];
    $: facultyOptions = ["Tất cả", ...Array.from(new Set(students.map((s) => s.faculty)))];
    const statusOptions = ["Tất cả", "Đang thực tập", "Đã ngừng"];

    $: filteredStudents = students.filter((s) => {
        const matchSearch = `${s.name} ${s.studentCode}`.toLowerCase().includes(searchTerm.toLowerCase());
        const matchUnit = selectedUnit === "Tất cả" || s.unit === selectedUnit;
        const matchFaculty = selectedFaculty === "Tất cả" || s.faculty === selectedFaculty;
        const matchStatus =
            selectedStatus === "Tất cả" ||
            (selectedStatus === "Đang thực tập" && s.status === "active") ||
            (selectedStatus === "Đã ngừng" && s.status === "paused");
        return matchSearch && matchUnit && matchFaculty && matchStatus;
    });

    let selectedStudent: Student | null = null;
    let studentModal: HTMLDialogElement;

    function openStudentModal(student: Student) {
        selectedStudent = student;
        studentModal?.showModal();
    }
</script>

<div class="drawer lg:drawer-open">
    <input id="my-drawer" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content">
        <div class="">
            <input
                type="radio"
                name="my_tabs"
                id="tab-dashboard"
                class="peer hidden"
                checked
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-6">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Tổng quan khoa</h2>
                    <label for="my-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </label>
                </div>
                
                <div class="flex flex-col lg:flex-row gap-4">
                    <div class="stats shadow w-full">
                        <div class="stat">
                            <div class="stat-title">Ngừng thực tập</div>
                            <div class="stat-value text-warning">{students.length}</div>
                            <div class="stat-desc">Toàn khoa</div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Đang thực tập</div>
                            <div class="stat-value text-success">{students.filter(s => s.status === 'active').length}</div>
                            <div class="stat-desc">Theo dõi theo tháng</div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Số đơn vị</div>
                            <div class="stat-value">{units.length}</div>
                            <div class="stat-desc">Trong khoa</div>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div class="card bg-base-100 shadow">
                        <div class="card-body">
                            <h2 class="card-title">Phân bổ theo đơn vị</h2>
                            <div class="overflow-x-auto">
                                <table class="table">
                                    <thead>
                                        <tr>
                                            <th>Đơn vị</th>
                                            <th>Tổng SV</th>
                                            <th>Đang TT</th>
                                            <th>Tạm ngừng</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {#each units as unit}
                                            <tr>
                                                <td class="font-medium">{unit.name}</td>
                                                <td>{unit.studentCount}</td>
                                                <td><span class="badge badge-success">{unit.activeCount}</span></td>
                                                <td><span class="badge badge-warning">{unit.pausedCount}</span></td>
                                            </tr>
                                        {/each}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div class="card bg-base-100 shadow">
                        <div class="card-body">
                            <h2 class="card-title">Thống kê theo khoa</h2>
                            <div class="space-y-4">
                                {#each facultyOptions.slice(1) as faculty}
                                    {@const facultyStudents = students.filter(s => s.faculty === faculty)}
                                    <div class="flex justify-between items-center">
                                        <span class="text-sm">{faculty}</span>
                                        <div class="flex gap-2">
                                            <span class="badge badge-primary">{facultyStudents.length}</span>
                                            <span class="text-xs text-base-content/70">
                                                {facultyStudents.filter(s => s.status === 'active').length} đang TT
                                            </span>
                                        </div>
                                    </div>
                                {/each}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <div class="flex flex-col gap-3">
                            <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                                <div class="form-control">
                                    <label class="input input-bordered flex items-center gap-2 w-full">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 opacity-70"><path fill-rule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 4.21 12.036l4.252 4.253a.75.75 0 1 0 1.06-1.06l-4.253-4.252A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z" clip-rule="evenodd"/></svg>
                                        <input bind:value={searchTerm} aria-label="Tìm kiếm sinh viên" type="text" class="grow" placeholder="Tìm theo tên / MSSV" />
                                    </label>
                                </div>
                                <div class="form-control">
                                    <select class="select select-bordered" bind:value={selectedUnit}>
                                        {#each unitOptions as opt}
                                            <option value={opt}>{opt === 'Tất cả' ? 'Đơn vị: Tất cả' : opt}</option>
                                        {/each}
                                    </select>
                                </div>
                                <div class="form-control">
                                    <select class="select select-bordered" bind:value={selectedStatus}>
                                        {#each statusOptions as opt}
                                            <option value={opt}>{opt}</option>
                                        {/each}
                                    </select>
                                </div>
                                <div class="form-control">
                                    <select class="select select-bordered" bind:value={selectedFaculty}>
                                        {#each facultyOptions as opt}
                                            <option value={opt}>{opt === 'Tất cả' ? 'Khoa: Tất cả' : opt}</option>
                                        {/each}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Sinh viên</th>
                                        <th>MSSV</th>
                                        <th>Khoa</th>
                                        <th>Đơn vị</th>
                                        <th>Giờ tháng này</th>
                                        <th>Trạng thái</th>
                                        <th class="text-right">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each filteredStudents as s}
                                        <tr>
                                            <td>
                                                <div class="flex items-center gap-3">
                                                    <div class="avatar">
                                                        <div class="mask mask-squircle w-12 h-12">
                                                            <img src={s.avatarUrl} alt={s.name} />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <div class="font-medium">{s.name}</div>
                                                        <div class="text-sm opacity-70">Tổng: {s.hoursTotal}h</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{s.studentCode}</td>
                                            <td>{s.faculty}</td>
                                            <td>{s.unit}</td>
                                            <td>{s.hoursThisMonth}h</td>
                                            <td>
                                                {#if s.status === 'active'}
                                                    <div class="badge badge-success whitespace-nowrap">Đang thực tập</div>
                                                {:else}
                                                    <div class="badge badge-warning whitespace-nowrap">Đã ngừng</div>
                                                {/if}
                                            </td>
                                            <td>
                                                <div class="flex justify-end gap-2">
                                                    <button class="btn btn-outline btn-xs" onclick={() => openStudentModal(s)}>Xem</button>
                                                </div>
                                            </td>
                                        </tr>
                                    {/each}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="peer-checked:hidden hidden"
            ></div>
        </div>
        <div class="">
            <input
                type="radio"
                name="my_tabs"
                id="tab-process"
                class="peer hidden"
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-4">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Báo cáo & Thống kê</h2>
                    <label for="my-drawer" class="btn btn-ghost btn-sm" aria-label="Mở tab">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </label>
                </div>
                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <h2 class="card-title">Báo cáo tổng hợp</h2>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button class="btn btn-outline">Xuất báo cáo toàn khoa</button>
                            <button class="btn btn-outline">Xuất danh sách theo đơn vị</button>
                            <button class="btn btn-outline">Thống kê theo khoa</button>
                            <button class="btn btn-outline">Báo cáo tiến độ</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="drawer-side">
        <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
        <ul class="menu bg-base-200 text-base-content min-h-full w-80 p-4 h-full flex flex-col">
            <li>
                <label
                    for="tab-dashboard"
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
                            d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
                        />
                    </svg>
                    Tổng quan
                </label>
            </li>
            <li>
                <label
                    for="tab-process"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="size-6"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125v-15.75Z"
                        />
                    </svg>
                    Báo cáo
                </label>
            </li>
            <li class="mt-auto">
                <a href="" class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-600 hover:text-red-700" onclick="{Logout}">
                    <svg xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    class="w-6 h-6">
                  <path stroke-linecap="round" 
                        stroke-linejoin="round" 
                        stroke-width="2" 
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 
                           01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
                </svg>
                
                    Đăng xuất
                </a>
            </li>
        </ul>
    </div>
</div>

<dialog bind:this={studentModal} class="modal">
    <div class="modal-box w-11/12 max-w-2xl">
        <h3 class="font-bold text-lg">Thông tin thực tập sinh</h3>
        {#if selectedStudent}
            <div class="mt-4 flex items-start gap-4">
                <div class="avatar">
                    <div class="w-20 rounded-full">
                        <img src={selectedStudent.avatarUrl} alt={selectedStudent.name} />
                    </div>
                </div>
                <div class="space-y-1">
                    <div class="font-semibold">{selectedStudent.name}</div>
                    <div class="text-sm opacity-70">MSSV: {selectedStudent.studentCode}</div>
                    <div class="text-sm opacity-70">Khoa: {selectedStudent.faculty} • Năm {selectedStudent.year}</div>
                    <div class="text-sm opacity-70">Đợt: {selectedStudent.batch}</div>
                    <div class="text-sm opacity-70">Đơn vị: {selectedStudent.unit}</div>
                    <div class="text-sm">
                        Trạng thái:
                        {#if selectedStudent.status === 'active'}
                            <span class="badge badge-success">Đang thực tập</span>
                        {:else}
                            <span class="badge badge-warning">Đã ngừng</span>
                        {/if}
                    </div>
                    <div class="text-sm">Tháng này: <b>{selectedStudent.hoursThisMonth}h</b> • Tổng: <b>{selectedStudent.hoursTotal}h</b></div>
                </div>
            </div>
        {/if}
        <div class="modal-action">
            <form method="dialog">
                <button class="btn">Đóng</button>
            </form>
        </div>
    </div>
</dialog>
