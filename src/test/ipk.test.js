function hitungIPK(matkulList) {
  if (!Array.isArray(matkulList) || matkulList.length === 0) {
    return 0;
  }

  let totalBobotSks = 0;
  let totalSks = 0;

  for (const item of matkulList) {
    const sks = Number(item.sks);
    const nilai = Number(item.nilai);

    if (Number.isNaN(sks) || Number.isNaN(nilai) || sks <= 0) {
      continue;
    }

    totalBobotSks += sks * nilai;
    totalSks += sks;
  }

  if (totalSks === 0) {
    return 0;
  }

  return Number((totalBobotSks / totalSks).toFixed(2));
}

function predikatIPK(ipk) {
  if (ipk >= 3.51) return 'Cum Laude';
  if (ipk >= 3.0) return 'Sangat Memuaskan';
  if (ipk >= 2.75) return 'Memuaskan';
  return 'Cukup';
}

module.exports = {
  hitungIPK,
  predikatIPK,
};
