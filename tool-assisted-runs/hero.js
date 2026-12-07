// Shared by scripts/generate-runs.js (static pages) and app.js (expand/collapse),
// so the heading and intro always match the run that is currently expanded.

export function runHero(record) {
    const fileLabel = record.inputFile && record.inputFile.label ? record.inputFile.label : "movie";
    return {
        crumb: `${record.game} (${record.branch})`,
        handle: record.game,
        hobby: `${record.branch} TAS in ${record.time}`,
        bio:
            `Tool-assisted speedrun of ${record.game} (${record.platform}), ${record.branch}, ` +
            `completed in ${record.time} using ${record.emulator}. ` +
            `Watch the encode, download the ${fileLabel} input file and read the author notes below.`,
        title: `[TAS] ${record.game} (${record.platform}) - ${record.branch} in ${record.time} by GMP`,
    };
}
