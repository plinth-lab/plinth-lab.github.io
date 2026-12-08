/** KPI 卡片的有限坐标 sparkline 与趋势计算，不依赖业务服务。 */
/** 生成折线和闭合面积路径；无效值被过滤，平坦序列位于中线。 */
export declare function buildSparklineSvgPath(points: readonly number[], width?: number, height?: number): {
    linePath: string;
    areaPath: string;
    min: number;
    max: number;
};
/** 相对前值的百分比变化；零基数用 ±100% 表示从零开始的变化。 */
export declare function computeTrendDelta(current: number, previous: number): {
    deltaPercent: number;
    direction: 'up' | 'down' | 'flat';
};
