/**
 * Simple Moving Average — display-only overlay.
 * Input bars: [{ time, close, ... }]
 */
export default {
  id: "sma",
  name: "SMA",
  description: "Đường trung bình động đơn giản",
  type: "overlay",
  defaults: { period: 20, color: "#f5c451", lineWidth: 1 },
  create({ chart, settings, series: pooledSeries = null }) {
    let current = { ...settings };
    const clampWidth = w => Math.max(1, Math.min(4, Math.round(Number(w)) || 1));
    const labelFor = () => current.showValueLabels === true ? "SMA " + current.period : "";

    const series = pooledSeries || chart.addLineSeries({
      color: current.color,
      lineWidth: clampWidth(current.lineWidth),
      priceLineVisible: false,
      lastValueVisible: current.showValueLabels === true,
      title: labelFor()
    });

    if (pooledSeries) {
      series.applyOptions({
        visible: true,
        color: current.color,
        lineWidth: clampWidth(current.lineWidth),
        priceLineVisible: false,
        lastValueVisible: current.showValueLabels === true,
        title: labelFor()
      });
    }

    function calculate(bars) {
      const period = Math.max(1, Math.floor(Number(current.period) || 20));
      const valid = bars.filter(b => Number.isFinite(Number(b?.close)));
      const output = [];
      let sum = 0;
      for (let i = 0; i < valid.length; i++) {
        sum += Number(valid[i].close);
        if (i >= period) sum -= Number(valid[i - period].close);
        if (i >= period - 1) {
          output.push({ time: valid[i].time, value: sum / period });
        }
      }
      return output;
    }

    return {
      setData(bars) {
        series.setData(calculate(bars));
      },
      setOptions(next) {
        current = { ...current, ...next };
        series.applyOptions({
          color: current.color,
          lineWidth: clampWidth(current.lineWidth),
          lastValueVisible: current.showValueLabels === true,
          title: labelFor()
        });
      },
      destroy() {
        if (pooledSeries) {
          series.setData([]);
          series.applyOptions({ visible: false });
        } else {
          chart.removeSeries(series);
        }
      }
    };
  }
};
