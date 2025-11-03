<script lang="ts">

	type Faculty = { id: number; name: string };

	type PageData = {
		faculties?: Faculty[];
		departments?: Department[];
		positions?: Position[];
	};

	let { data } = $props() as { data: PageData };
	import { env } from "$env/dynamic/public";
	import { SubmitForm } from "./api";

	type Department = { id: number; name: string; idFaculty: number | null };
	type Position = { id: number; name: string; idDepartment: number };

	let selectedFacultyId = $state<number | null>(null);
	let selectedDepartmentId = $state<number | null>(null);
	let selectedPositionId = $state<number | null>(null);
	let availableDepartments = $state<Department[]>([]);
	let availablePositions = $state<Position[]>([]);
	let fullName = $state("");
	let studentId = $state("");
	let className = $state("");
	let phoneNumber = $state("");
	let email = $state("");
	let idCard = $state("");
	let isFirst = $state<boolean | null>(null);

	const zaloLinks = (env.PUBLIC_VITE_GROUP_ZALO_LIST || "")
		.split(",")
		.map((o) => o.trim());

	$effect(() => {
		const departments = (data.departments ?? []) as Department[];

		if (selectedFacultyId !== null) {
			availableDepartments = departments.filter(
				(d: Department) => d.idFaculty === selectedFacultyId || d.idFaculty === null,
			);
		} else {
			availableDepartments = departments.filter(
				(d: Department) => d.idFaculty === null,
			);
		}
		selectedDepartmentId = null;
		selectedPositionId = null;
	});

	$effect(() => {
		const positions = (data.positions ?? []) as Position[];

		if (selectedDepartmentId) {
			availablePositions = positions.filter(
				(p: Position) => p.idDepartment === selectedDepartmentId,
			);
		} else {
			availablePositions = [];
		}
		selectedPositionId = null;
	});

	let isFormValid = $derived(
		fullName.trim() !== "" &&
			studentId.trim() !== "" &&
			className.trim() !== "" &&
			phoneNumber.trim() !== "" &&
			email.trim() !== "" &&
			idCard.trim() !== "" &&
			isFirst !== null &&
			selectedFacultyId !== null &&
			selectedDepartmentId !== null &&
			selectedPositionId !== null,
	);

	const handleSubmit = async () => {
		await SubmitForm({
			studentCode: studentId,
			fullName,
			class: className,
			email,
			phoneNumber,
			idCard,
			idFaculty: selectedFacultyId ?? 0,
			idDepartment: selectedDepartmentId!,
			idPosition: selectedPositionId!,
			isFirst: isFirst!,
		});
	};
</script>

<div class="bg-base-200 p-4 md:p-8 min-h-screen">
	<div class="max-w-3xl mx-auto">
		<div class="card bg-base-100 shadow-xl">
			<div class="card-body">
				<h1 class="card-title text-3xl justify-center">
					ĐĂNG KÝ THỰC TẬP SỚM
				</h1>
				<div class="divider"></div>

				<h2 class="card-title">
					Mục đích và chuẩn đầu ra học phần thực tập:
				</h2>
				<p>
					Sinh viên xem thông tin chi tiết học phần được cung cấp
					trong học phần Thực tập trên hệ thống LMS của Trường <a
						class="link link-primary"
						href="http://learn.lhu.edu.vn"
						target="_blank">learn.lhu.edu.vn</a
					>
				</p>
				<div class="divider"></div>
				<h2 class="card-title">Đối tượng đăng ký:</h2>
				<p>sinh viên năm 2 năm 3 hệ chính quy</p>
				<div class="divider"></div>
				<h2 class="card-title">
					Thời gian đăng ký và tiếp nhận đơn vị thực tập
				</h2>
				<ul class="list-disc list-inside space-y-2">
					<li>
						<strong
							>Từ ngày 01 – 10 hàng tháng (Gọi là Tháng T):</strong
						> SV đăng ký thông tin theo form này (Sau thời gian này trong
						tháng sinh viên đăng ký sẽ được chuyển sang tháng tiếp theo)
					</li>
					<li>
						<strong>Từ ngày 10 - 20:</strong> Khoa gửi thông tin SV đăng
						ký đến các đơn vị thực tập về các đơn vị trong Trường Đại
						học Lạc Hồng.
					</li>
					<li>
						<strong>Từ ngày 21 đến cuối tháng:</strong> Khoa thông báo
						danh sách sinh viên được tiếp nhận thực tập tại đơn vị
					</li>
				</ul>
				<div class="divider"></div>
				<h2 class="card-title">Lưu ý:</h2>
				<ul class="list-disc list-inside space-y-2">
					<li>
						Mỗi đợt thực tập sinh viên sẽ được thêm tài khoản vào
						Đợt tương ứng kỳ thực tập trong khóa học Thực tập trên
						hệ thống LMS.
					</li>
					<li>
						Mỗi đợt thực tập sẽ có một group zalo tương ứng để nhận
						thông tin nhanh và trao đổi thông tin.
					</li>
					<li>
						Nếu sinh viên chưa được thêm vào 1 trong 2 nội dung trên
						cần liên hệ Nhân viên Quản lý thực tập của Khoa để được
						thêm tài khoản.
					</li>
				</ul>
				<div class="divider"></div>

				<p class="font-bold">
					Mọi thắc mắc vui lòng liên hệ email <a
						class="link link-primary"
						href="https://mail.google.com/mail/?view=cm&to=cntt.lhu@gmail.com"
						>cntt@lhu.edu.vn</a
					>
				</p>
				<p class="font-bold">
					Join 1 trong {zaloLinks.length} group zalo để nhận thông tin
				</p>
				<ul class="list-disc list-inside font-bold">
					{#each zaloLinks as p, o}
						<li>
							<a
								class="link link-primary"
								href={p}
								target="_blank">CNTT - Thực tập sớm {o + 1}</a
							>
						</li>
					{/each}
				</ul>

				<div class="divider"></div>

				<form
					method="POST"
					class="space-y-8 pt-4"
					onsubmit={handleSubmit}
				>
					<label class="floating-label block">
						<span class="text-primary">Họ tên</span>
						<input
							bind:value={fullName}
							type="text"
							placeholder="Họ tên"
							class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"
						/>
					</label>

					<label class="floating-label block">
						<span class="text-primary">MSSV</span>
						<input
							bind:value={studentId}
							type="text"
							placeholder="MSSV"
							class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"
						/>
					</label>

					<label class="floating-label block">
						<span class="text-primary">Lớp</span>
						<input
							bind:value={className}
							type="text"
							placeholder="Lớp"
							class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"
						/>
					</label>

					<label class="floating-label block">
						<span class="text-primary">Số điện thoại liên lạc</span>
						<input
							bind:value={phoneNumber}
							type="text"
							placeholder="Số điện thoại liên lạc"
							class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"
						/>
					</label>

					<label class="floating-label block">
						<span class="text-primary">Email</span>
						<input
							bind:value={email}
							type="text"
							placeholder="Email"
							class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"
						/>
					</label>

					<label class="floating-label block">
						<span class="text-primary">Căn cước công dân</span>
						<input
							bind:value={idCard}
							type="text"
							placeholder="Căn cước công dân"
							class="input input-md focus:input-primary w-full border-0 border-b-2 rounded-none outline-none bg-transparent shadow-none focus:outline-none focus:ring-0 focus:shadow-none"
						/>
					</label>

					<div class="form-control">
						<span class="label-text font-bold"
							>Lần đăng ký thực tập</span
						>
						<div class="flex gap-4 mt-2">
							<label
								class="flex cursor-pointer items-center gap-2"
							>
								<input
									type="radio"
									name="radio-4"
									class="radio radio-primary"
									bind:group={isFirst}
									value={true}
								/>
								<span>Lần đầu tiên</span>
							</label>
							<label
								class="flex cursor-pointer items-center gap-2"
							>
								<input
									type="radio"
									name="radio-4"
									class="radio radio-primary"
									bind:group={isFirst}
									value={false}
								/>
								<span>Đã thực tập trước đó</span>
							</label>
						</div>
					</div>

					<div class="form-control space-y-2">
						<label class="label" for="faculty-select">
							<span class="label-text font-bold">Chọn Khoa</span>
						</label>
						<select
							id="faculty-select"
							bind:value={selectedFacultyId}
							class="select select-bordered w-full"
						>
							<option value={null}>-- Chọn khoa --</option>
							{#each data.faculties ?? [] as q}
									<option value={q.id}>{q.name}</option>
							{/each}
						</select>
					</div>

					<div class="form-control space-y-2">
						<label class="label" for="department-select">
							<span class="label-text font-bold">Chọn đơn vị</span
							>
						</label>
						<select
							id="department-select"
							bind:value={selectedDepartmentId}
							class="select select-bordered w-full"
							disabled={availableDepartments.length === 0}
						>
							<option value={null}
								>-- Vui lòng chọn đơn vị --</option
							>
							{#each availableDepartments as i}
								<option value={i.id}>{i.name}</option>
							{/each}
						</select>
					</div>

					<div class="form-control space-y-2">
						<label class="label" for="position-select">
							<span class="label-text font-bold">Chọn Vị trí</span
							>
						</label>
						<select
							id="position-select"
							bind:value={selectedPositionId}
							class="select select-bordered w-full"
							disabled={!selectedDepartmentId}
						>
							<option value={null}
								>-- Vui lòng chọn vị trí --</option
							>
							{#each availablePositions as p}
								<option value={p.id}>{p.name}</option>
							{/each}
						</select>
					</div>

					<div class="form-control mt-6 justify-end flex">
						<button
							type="submit"
							class="btn btn-primary"
							disabled={!isFormValid}>Gửi đơn đăng ký</button
						>
					</div>
				</form>
			</div>
		</div>
	</div>
</div>
