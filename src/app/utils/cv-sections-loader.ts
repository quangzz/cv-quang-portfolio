// Bộ nạp lười (code-splitting) cho 3 phân khu chỉ hiển thị ở chế độ Hồ sơ CV
export const loadSkillsGrid = () =>
  import('../components/features/SkillsGrid').then((m) => ({ default: m.SkillsGrid }));

export const loadExperienceTimeline = () =>
  import('../components/features/ExperienceTimeline').then((m) => ({
    default: m.ExperienceTimeline,
  }));

export const loadEducationHardware = () =>
  import('../components/features/EducationHardwareSection').then((m) => ({
    default: m.EducationHardwareSection,
  }));

// Tải trước các chunk CV khi di chuột vào nút chuyển CV hoặc ngay trước khi in PDF
export function preloadCvSections(): Promise<unknown[]> {
  return Promise.all([
    loadSkillsGrid(),
    loadExperienceTimeline(),
    loadEducationHardware(),
  ]);
}
