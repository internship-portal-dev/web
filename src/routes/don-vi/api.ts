export type NewIntern = {
    fullName: string
    studentCode: string
    faculty: string
    department: string
    position: string
}


export async function APITiepNhan() : Promise<NewIntern[]> {
    //     const response = await baseCallAPI.post("/intern/get-new-ntern",{})
    //    if(response.data.success) return 

    const mockData: NewIntern[] = [
        {
            "fullName": "Nguyễn Văn A",
            "studentCode": "SV001",
            "faculty": "Công nghệ thông tin",
            "department": "Phát triển phần mềm",
            "position": "Thực tập Frontend"
        },
        {
            "fullName": "Trần Thị B",
            "studentCode": "SV002",
            "faculty": "Kinh tế",
            "department": "Marketing",
            "position": "Thực tập Marketing Online"
        },
        {
            "fullName": "Phạm Minh C",
            "studentCode": "SV003",
            "faculty": "Cơ khí",
            "department": "Cơ điện tử",
            "position": "Thực tập Thiết kế CAD"
        },
        {
            "fullName": "Lê Thị D",
            "studentCode": "SV004",
            "faculty": "Ngoại ngữ",
            "department": "Tiếng Anh thương mại",
            "position": "Thực tập Biên phiên dịch"
        },
        {
            "fullName": "Võ Đức E",
            "studentCode": "SV005",
            "faculty": "Điện - Điện tử",
            "department": "Tự động hóa",
            "position": "Thực tập Kỹ thuật viên"
        }
    ]
    return Promise.resolve(mockData)
}

export async function approveIntern(ids: string[]): Promise<{ success: boolean; message?: string }> {
    // TODO: replace with real API call, e.g. baseCallAPI.post('/intern/approve', { ids })
    // For now we mock the behavior and log the ids so the UI can be developed against it.
    console.log('approveIntern called with ids:', ids);
    // simulate success
    return Promise.resolve({ success: true });
}

