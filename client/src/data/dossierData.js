const ONE_HOUR_MS = 3600 * 1000;

export const DOSSIERS = {
  himass: {
    user: 'Himass',
    playerId: 'UIT-ESP-0142',
    banReason:
      'Bị tạm khóa 72 giờ sau khi hệ thống ghi nhận hành vi gây hấn trong chat và rời trận chủ động ở vòng bảng.',
    incidents: [
      { category: 'Chat toxicity', teamPenalty: 12, leagueBaseline: 4 },
      { category: 'Intentional disconnect', teamPenalty: 9, leagueBaseline: 5 },
      { category: 'Unsporting behavior', teamPenalty: 3, leagueBaseline: 6 },
    ],
    deadlineTimestamp: Date.now() + ONE_HOUR_MS,
  },
  tanvuu: {
    user: 'TanVuu',
    playerId: 'UIT-ESP-0287',
    banReason:
      'Bị tạm khóa sau khi bị đánh giá chia sẻ tài khoản và có dấu hiệu dàn xếp tỉ số trong loạt trận playoffs.',
    incidents: [
      { category: 'Account sharing', teamPenalty: 18, leagueBaseline: 6 },
      { category: 'Match fixing attempt', teamPenalty: 24, leagueBaseline: 10 },
      { category: 'Late check-in', teamPenalty: 2, leagueBaseline: 4 },
    ],
    deadlineTimestamp: Date.now() + ONE_HOUR_MS,
  },
};

export const DISPROPORTIONALITY_THRESHOLD = 1.5;

export function computeMatrix(dossierData) {
  const entries = Object.entries(dossierData).map(([key, dossier]) => {
    const rows = dossier.incidents.map((incident) => {
      const severityRatio = incident.teamPenalty / incident.leagueBaseline;

      return {
        ...incident,
        severityRatio: Number(severityRatio.toFixed(2)),
        disproportional: severityRatio > DISPROPORTIONALITY_THRESHOLD,
      };
    });

    return [key, rows];
  });

  return Object.fromEntries(entries);
}
