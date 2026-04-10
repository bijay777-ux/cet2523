export default function PeakMetricsSection({
  metabolismPct = 0,
  energyPct = 0,
}) {
  const metabolismText = `${metabolismPct >= 0 ? "+" : ""}${metabolismPct}%`;
  const energyText = `${energyPct >= 0 ? "+" : ""}${energyPct}%`;

  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Peak</h2>
      <p className="text-gray-600 mb-8">
        Your trends are calculated from recent workout history.
      </p>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-linear-to-br from-green-50 to-green-100 rounded-lg p-6">
          <p className="text-sm font-semibold text-gray-600 mb-2">METABOLISM</p>
          <p className="text-3xl font-bold text-green-600">{metabolismText}</p>
        </div>

        <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-lg p-6">
          <p className="text-sm font-semibold text-gray-600 mb-2">
            ENERGY LEVELS
          </p>
          <p className="text-3xl font-bold text-blue-600">{energyText}</p>
        </div>
      </div>
    </div>
  );
}
