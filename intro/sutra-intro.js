/*!
 * Sutra intro: one thread, woven into the mark.
 *
 *   const intro = SutraIntro.mount(element, { speed: 1, onComplete() {} });
 *   intro.replay(); intro.skip(); intro.destroy();
 *
 * No dependencies. Also fires a bubbling "sutra:complete" event on the element.
 */
(() => {
  // Traced from the logo artwork (787 x 787 units). Each ribbon face is a pair of edge rails.
  const LOGO = {"poly":[405.6,3.5,407.5,3.2,417.5,8.4,604.4,107.5,659.5,137.2,720.4,172.5,720.8,173.5,723.0,281.5,721.8,289.5,718.6,298.5,713.9,306.5,710.0,311.5,706.1,315.5,698.5,321.9,690.5,327.0,684.5,330.1,660.5,340.1,616.5,354.0,490.5,391.2,482.5,393.9,459.5,400.4,347.5,434.3,298.5,450.1,265.5,463.2,231.5,479.2,213.5,489.1,194.6,500.5,184.5,507.5,166.5,521.3,154.5,531.5,150.6,535.5,150.3,536.5,233.5,577.3,344.5,632.8,345.0,631.5,345.1,624.5,345.0,459.5,345.0,449.5,345.5,448.8,581.5,377.1,593.5,382.1,626.5,397.4,656.5,413.1,674.4,423.5,688.5,432.5,698.5,440.2,706.5,447.3,712.8,454.5,717.8,461.5,720.6,467.5,722.8,475.5,722.9,481.5,721.8,490.5,719.6,497.5,713.9,509.5,709.6,516.5,701.5,526.2,692.5,534.8,682.5,542.6,672.5,549.2,657.5,535.1,647.5,528.0,635.5,521.1,587.5,498.3,463.5,441.2,454.4,437.5,454.2,570.5,453.8,574.5,451.8,579.5,449.8,582.5,445.5,586.8,438.5,591.9,430.4,596.5,405.5,608.8,363.5,628.1,350.8,634.5,349.9,635.5,369.5,645.9,426.5,674.2,531.5,628.1,627.5,587.6,637.5,582.9,661.5,569.7,676.5,559.9,684.5,553.7,697.5,542.1,704.5,534.3,712.9,522.5,719.7,509.5,723.7,497.5,725.5,485.5,726.5,490.5,727.9,571.5,726.7,583.5,723.8,596.5,720.0,606.5,710.9,622.5,701.5,634.2,689.5,645.8,676.5,655.7,665.5,662.8,645.5,673.7,624.5,683.7,590.5,698.6,562.5,710.2,483.4,744.5,404.4,778.5,391.5,783.9,390.5,783.8,291.5,732.4,75.5,623.9,74.9,622.5,75.0,569.5,135.5,539.9,143.3,535.5,144.2,473.5,146.4,460.5,150.2,448.5,158.2,433.5,163.1,426.5,169.5,418.9,175.5,412.9,185.5,404.3,200.5,393.3,218.5,382.2,233.5,374.2,248.5,367.0,260.5,362.1,282.5,354.5,364.5,329.7,580.5,260.8,611.5,250.7,638.5,240.9,659.5,231.6,679.5,219.6,686.2,214.5,694.5,206.9,699.8,200.5,703.8,194.5,707.9,184.5,707.5,183.1,653.4,211.5,622.5,226.6,444.5,133.1,412.5,116.8,411.5,116.9,410.9,143.5,410.9,289.5,410.5,301.5,402.5,304.7,373.5,314.1,346.5,323.7,345.3,323.5,345.1,146.5,344.5,145.1,230.5,201.3,169.5,233.4,155.5,242.4,142.5,252.4,123.2,270.5,108.3,287.5,96.1,305.5,90.4,316.5,83.3,334.5,80.1,346.5,79.9,350.5,80.6,350.5,85.0,338.5,92.3,324.5,100.2,312.5,105.5,305.7,106.5,305.4,109.6,308.5,121.5,317.9,138.5,328.8,166.5,342.7,219.5,367.0,220.3,367.5,220.5,368.5,202.5,378.2,194.5,383.1,182.5,391.1,169.5,401.0,159.5,410.8,153.4,417.5,143.1,431.5,138.5,439.4,137.5,439.2,121.5,430.0,97.5,413.0,89.2,405.5,80.2,395.5,74.2,386.5,69.4,377.5,65.3,366.5,63.2,357.5,62.1,345.5,61.9,288.5,62.0,258.5,63.2,243.5,67.1,224.5,71.3,212.5,77.2,200.5,82.1,192.5,91.2,180.5,106.5,165.3,122.5,153.3,146.5,138.2,169.5,125.2,210.5,103.6],"faces":{"G":[[50.0,486.0,56.6,489.3,62.7,492.4,69.3,495.6,75.4,498.7,82.0,502.0,88.1,505.1,94.7,508.4,100.8,511.4,107.4,514.7,113.5,517.8,120.1,521.1,126.7,524.4,132.8,527.4,139.4,530.7,145.5,533.8,152.1,537.1,158.2,540.1,164.8,543.4,170.9,546.5,177.5,549.8,183.6,552.8,190.2,556.1,196.4,559.2,202.9,562.5,209.5,565.8,215.6,568.8,222.2,572.1,228.4,575.2,234.9,578.5,241.1,581.5,247.6,584.8,253.8,587.9,260.4,591.2,266.5,594.2,273.1,597.5,279.6,600.8,285.8,603.9,292.4,607.2,298.5,610.2,305.1,613.5,311.2,616.6,317.8,619.9,323.9,622.9,330.5,626.2,336.6,629.3,343.2,632.6,349.3,635.6,355.9,638.9,362.5,642.2,368.6,645.3,375.2,648.6,381.3,651.6,387.9,654.9,394.0,658.0,400.6,661.3,406.7,664.4,413.3,667.6,419.4,670.7,426.0,674.0,430.6,672.0,435.3,670.2,440.4,668.0,445.0,666.0,450.1,663.8,454.8,661.7,459.9,659.5,465.0,657.3,469.7,655.3,474.8,653.0,479.5,651.0,484.5,648.7,489.6,646.5,494.3,644.5,499.4,642.2,504.0,640.2,509.1,638.0,513.8,636.0,518.9,633.7,524.0,631.5,528.7,629.5,533.8,627.3,538.4,625.2,543.6,623.1,548.2,621.1,553.3,618.9,558.4,616.7,563.1,614.7,568.2,612.5,572.9,610.6,578.1,608.5,583.2,606.3,587.9,604.3,593.0,602.2,597.7,600.2,602.9,598.0,607.6,596.0,612.7,593.9,617.8,591.7,622.5,589.7,627.6,587.5,632.3,585.3,637.3,582.9,642.2,580.3,646.7,577.9,651.6,575.2,656.0,572.7,660.8,569.9,665.1,567.2,669.8,564.2,674.4,561.1,678.6,558.1,683.0,554.7,686.9,551.5,691.1,547.9,694.9,544.4,698.8,540.4,702.5,536.3,705.7,532.4,709.0,527.9,711.8,523.6,714.6,518.8,717.2,513.9,719.4,509.3,721.4,504.2,722.9,499.4,724.1,494.4,725.1,490.7,726.0,487.5],[50.0,609.5,56.0,612.6,61.5,615.4,67.4,618.5,73.0,621.3,78.9,624.4,84.5,627.2,90.4,630.2,96.0,633.1,101.9,636.1,107.4,639.0,113.4,642.0,119.4,645.1,124.9,647.9,130.9,651.0,136.4,653.8,142.3,656.9,147.9,659.7,153.8,662.8,159.4,665.6,165.3,668.7,170.9,671.5,176.8,674.6,182.3,677.4,188.3,680.5,194.3,683.5,199.8,686.4,205.7,689.4,211.3,692.3,217.2,695.3,222.8,698.2,228.7,701.2,234.3,704.1,240.2,707.1,245.7,710.0,251.7,713.0,257.7,716.1,263.2,718.9,269.1,722.0,274.7,724.8,280.6,727.9,286.2,730.7,292.1,733.8,297.7,736.6,303.6,739.7,309.1,742.5,315.1,745.6,320.6,748.4,326.6,751.5,332.6,754.5,338.1,757.4,344.0,760.4,349.6,763.3,355.5,766.3,361.1,769.1,367.0,772.2,372.6,775.0,378.5,778.1,384.0,780.9,390.0,784.0,397.0,781.3,403.3,778.8,410.1,775.9,416.4,773.2,423.3,770.3,429.6,767.6,436.5,764.7,443.4,761.8,449.7,759.1,456.5,756.1,462.9,753.4,469.7,750.4,476.6,747.4,482.9,744.7,489.8,741.7,496.0,739.0,502.9,736.0,509.2,733.4,516.1,730.4,522.9,727.4,529.2,724.7,536.0,721.8,542.3,719.1,549.2,716.1,555.5,713.4,562.3,710.4,569.2,707.5,575.5,704.8,582.4,701.9,588.7,699.3,595.5,696.3,602.3,693.3,608.6,690.5,615.5,687.5,621.8,684.8,628.6,681.8,634.8,678.9,641.5,675.6,648.2,672.2,654.3,669.0,660.8,665.4,666.7,661.9,673.0,657.9,679.2,653.6,684.7,649.5,690.4,644.7,695.5,640.1,700.7,634.7,705.2,629.6,709.7,623.6,713.8,617.4,717.2,611.4,720.4,604.7,722.8,598.4,724.9,591.2,726.3,584.5,727.2,577.1,727.7,569.6,727.8,562.8,727.7,555.3,727.6,548.4,727.5,540.9,727.4,533.5,727.3,526.6,727.2,519.1,727.1,512.2,727.0,504.7,726.8,497.9,726.5,490.4]],"F":[[727.0,508.0,726.6,505.5,726.2,502.9,725.8,500.4,725.4,497.9,725.1,495.3,724.7,492.8,724.3,490.3,723.9,487.4,723.6,484.9,723.2,482.4,722.9,479.8,722.5,477.3,722.1,474.8,721.5,472.4,720.8,469.9,720.0,467.5,719.0,465.2,717.9,462.9,716.7,460.7,715.4,458.6,713.9,456.5,712.2,454.2,710.6,452.2,708.9,450.3,707.2,448.4,705.4,446.6,703.6,444.8,701.7,443.1,699.7,441.4,697.8,439.8,695.8,438.2,693.8,436.6,691.7,435.1,689.7,433.5,687.6,432.1,685.2,430.4,683.1,429.0,680.9,427.6,678.7,426.3,676.6,424.9,674.4,423.6,672.2,422.3,670.0,421.0,667.8,419.7,665.6,418.4,663.3,417.2,661.1,415.9,658.9,414.6,656.7,413.4,654.2,412.0,651.9,410.7,649.7,409.5,647.4,408.3,645.2,407.1,642.9,405.9,640.6,404.7,638.4,403.5,636.1,402.3,633.8,401.2,631.5,400.0,629.2,398.9,626.9,397.8,624.6,396.6,622.1,395.4,619.7,394.3,617.4,393.2,615.1,392.1,612.8,391.1,610.5,390.0,608.2,388.9,605.8,387.8,603.5,386.8,601.2,385.7,598.9,384.6,596.6,383.6,594.2,382.5,591.9,381.5,589.3,380.3,587.0,379.2,584.6,378.2,582.3,377.1,580.0,376.1,577.6,375.0,575.3,374.0,573.0,372.9,570.6,371.9,568.3,370.8,566.0,369.7,563.6,368.7,561.3,367.6,559.0,366.6,556.3,365.4,554.0,364.3,551.7,363.3,549.3,362.2,547.0,361.2,544.7,360.1,542.3,359.1,540.0,358.0],[706.0,582.0,703.3,579.4,700.6,576.7,698.0,574.1,695.3,571.5,692.6,568.9,689.9,566.2,687.2,563.6,684.2,560.6,681.5,558.0,678.8,555.4,676.2,552.8,673.5,550.1,670.8,547.5,668.1,544.9,665.4,542.3,662.6,539.8,659.8,537.3,656.9,534.9,653.9,532.7,650.9,530.5,647.8,528.4,644.2,526.2,641.0,524.3,637.7,522.5,634.4,520.7,631.0,519.0,627.6,517.4,624.3,515.7,620.9,514.1,617.5,512.5,614.1,510.9,610.7,509.2,607.3,507.6,603.9,506.1,600.5,504.5,596.7,502.8,593.3,501.2,589.9,499.6,586.5,498.0,583.1,496.4,579.7,494.9,576.3,493.3,572.9,491.7,569.5,490.2,566.1,488.6,562.7,487.0,559.3,485.5,555.9,483.9,552.5,482.4,548.6,480.6,545.2,479.0,541.9,477.4,538.5,475.9,535.1,474.3,531.7,472.7,528.2,471.2,524.8,469.6,521.4,468.0,518.0,466.5,514.6,464.9,511.2,463.3,507.8,461.8,504.4,460.2,500.6,458.4,497.2,456.9,493.8,455.3,490.4,453.7,487.0,452.1,483.6,450.6,480.2,449.0,476.8,447.5,473.4,445.9,470.0,444.3,466.6,442.7,463.1,441.2,459.7,439.6,456.3,438.1,452.4,436.4,449.0,434.9,445.6,433.4,442.1,431.9,438.7,430.4,435.2,428.9,431.8,427.4,428.3,425.9,424.9,424.4,421.5,422.8,418.0,421.3,414.6,419.7,411.2,418.2,407.8,416.6,403.9,414.9,400.5,413.3,397.1,411.8,393.7,410.2,390.3,408.7,386.8,407.1,383.4,405.6,380.0,404.0]],"C":[[143.5,534.5,143.6,529.9,143.7,524.4,143.7,519.7,143.7,515.1,143.7,509.6,143.7,505.0,143.8,499.4,143.8,494.8,143.8,490.2,143.9,484.6,144.0,480.0,144.3,475.4,144.9,469.9,145.6,465.4,146.6,460.9,148.0,455.6,149.5,451.2,151.6,446.1,153.6,442.0,155.8,438.0,158.7,433.2,161.2,429.4,164.0,425.8,167.5,421.5,170.6,418.1,173.8,414.8,177.9,411.0,181.3,407.9,185.6,404.4,189.2,401.6,192.9,398.8,197.4,395.6,201.2,393.0,205.1,390.5,209.8,387.5,213.7,385.2,217.7,382.8,222.5,380.1,226.6,378.0,230.6,375.8,235.6,373.3,239.7,371.3,244.7,368.9,248.9,367.0,253.1,365.2,258.3,363.1,262.6,361.5,266.9,360.0,272.2,358.1,276.5,356.6,280.9,355.2,286.2,353.5,290.6,352.2,295.9,350.7,300.3,349.4,304.8,348.1,310.1,346.4,314.5,345.0,318.9,343.7,324.2,342.0,328.6,340.7,333.0,339.3,338.2,337.7,342.7,336.3,348.0,334.7,352.4,333.4,356.8,332.0,362.0,330.4,366.4,329.0,370.8,327.6,376.1,325.9,380.5,324.6,384.9,323.2,390.1,321.5,394.5,320.1,399.8,318.5,404.2,317.1,408.5,315.7,413.8,314.0,418.2,312.6,422.6,311.2,427.8,309.6,432.2,308.2,436.6,306.7,441.8,305.0,446.2,303.6,451.5,301.9,455.8,300.5,460.2,299.1,465.5,297.4,469.9,296.1,474.3,294.7,479.6,293.0,483.9,291.6,488.3,290.2,493.6,288.5,498.0,287.1,503.2,285.4,507.6,284.0,512.0,282.6,517.3,280.9,521.7,279.5,526.1,278.1,531.4,276.5,535.8,275.1,540.2,273.6,545.4,272.0,549.8,270.6,555.1,268.9,559.5,267.5,563.9,266.1,569.2,264.4,573.6,263.0,578.0,261.6,583.2,259.9,587.6,258.4,592.0,257.0,597.2,255.3,601.6,253.9,606.0,252.4,611.3,250.7,615.6,249.2,620.8,247.4,625.2,245.8,629.5,244.2,634.6,242.3,638.9,240.6,643.2,238.8,648.3,236.7,652.5,234.8,656.6,232.8,661.5,230.3,665.6,228.1,670.4,225.3,674.3,222.8,678.1,220.3,682.6,217.1,686.2,214.2,689.7,211.2,693.6,207.4,696.7,203.9,699.5,200.3,702.5,195.7,704.8,191.7,707.3,187.0,709.7,183.2,712.6,179.8,716.6,176.1,720.0,173.0],[150.5,535.9,153.3,533.0,156.8,529.7,159.8,527.1,162.9,524.5,166.6,521.4,169.7,518.9,173.5,515.9,176.7,513.4,179.9,511.0,183.8,508.2,187.1,505.8,190.4,503.5,194.4,500.9,197.8,498.7,201.2,496.6,205.3,494.1,208.8,492.1,212.9,489.6,216.4,487.6,219.9,485.6,224.1,483.3,227.7,481.4,231.2,479.5,235.5,477.3,239.0,475.5,242.6,473.8,247.0,471.7,250.6,470.0,255.0,468.0,258.6,466.3,262.3,464.7,266.7,462.8,270.4,461.3,274.1,459.8,278.6,458.0,282.3,456.5,286.1,455.0,290.5,453.3,294.3,451.9,298.1,450.5,302.6,448.9,306.4,447.6,311.0,446.1,314.8,444.9,318.6,443.6,323.2,442.2,327.1,440.9,330.9,439.7,335.5,438.2,339.3,437.0,343.1,435.8,347.7,434.3,351.6,433.2,356.2,431.8,360.1,430.6,363.9,429.4,368.5,428.0,372.4,426.8,376.2,425.6,380.8,424.2,384.7,423.0,388.5,421.9,393.1,420.5,397.0,419.3,401.6,417.9,405.4,416.8,409.3,415.7,413.9,414.3,417.8,413.1,421.6,412.0,426.2,410.6,430.1,409.4,433.9,408.3,438.5,406.9,442.3,405.7,447.0,404.3,450.8,403.2,454.6,402.0,459.2,400.6,463.1,399.5,466.9,398.3,471.6,397.0,475.4,395.9,479.3,394.8,483.9,393.4,487.7,392.2,492.3,390.8,496.1,389.6,500.0,388.5,504.6,387.1,508.5,386.0,512.3,384.9,516.9,383.5,520.8,382.4,524.6,381.2,529.2,379.8,533.1,378.7,537.7,377.3,541.5,376.1,545.4,375.0,550.0,373.6,553.9,372.5,557.7,371.4,562.3,370.0,566.2,368.9,570.0,367.7,574.7,366.4,578.5,365.2,583.1,363.8,587.0,362.6,590.8,361.5,595.4,360.1,599.3,359.0,603.2,357.9,607.8,356.5,611.6,355.4,615.5,354.2,620.1,352.8,624.0,351.6,627.8,350.5,632.4,349.1,636.3,347.9,640.9,346.5,644.7,345.2,648.5,344.0,653.1,342.4,656.9,341.1,660.7,339.8,665.2,338.1,668.9,336.7,672.7,335.2,677.1,333.3,680.8,331.7,685.1,329.6,688.6,327.7,692.1,325.7,696.2,323.1,699.4,320.8,702.5,318.3,706.1,315.1,708.9,312.2,711.5,309.1,714.3,305.3,716.4,301.9,718.5,297.6,720.0,293.9,721.2,290.1,722.3,285.4,723.0,281.5]],"A":[[724.0,174.5,717.6,171.1,710.9,167.5,704.5,164.0,698.1,160.6,691.4,157.0,685.0,153.6,678.6,150.2,672.3,146.8,665.5,143.1,659.1,139.7,652.8,136.3,646.0,132.7,639.6,129.3,633.3,125.8,626.5,122.2,620.1,118.8,613.8,115.4,607.0,111.8,600.6,108.3,594.3,104.9,587.9,101.5,581.1,97.9,574.8,94.5,568.4,91.1,561.6,87.4,555.2,84.0,548.9,80.6,542.1,77.0,535.7,73.6,529.4,70.2,523.0,66.7,516.2,63.1,509.9,59.7,503.5,56.3,496.7,52.7,490.4,49.2,484.0,45.8,477.2,42.2,470.9,38.8,464.5,35.4,457.7,31.7,451.4,28.3,445.0,24.9,438.6,21.5,431.9,17.9,425.5,14.5,419.1,11.0,412.4,7.4,406.0,4.0,400.0,6.3,394.4,9.2,388.9,12.1,383.4,15.0,377.8,17.8,372.3,20.6,366.7,23.4,361.1,26.3,355.6,29.2,350.0,32.0,344.5,34.9,338.9,37.7,333.3,40.6,327.8,43.4,322.3,46.3,316.7,49.2,311.2,52.1,305.6,54.9,300.0,57.7,294.5,60.6,288.9,63.4,283.4,66.3,278.4,68.8,272.9,71.6,267.3,74.4,261.7,77.2,256.2,80.1,250.7,83.0,245.2,85.9,239.6,88.7,234.1,91.6,228.5,94.5,223.0,97.3,217.4,100.2,211.8,103.0,206.3,105.8,200.7,108.7,195.2,111.7,189.7,114.6,184.2,117.5,178.7,120.5,173.1,123.4,167.7,126.4,162.2,129.4,156.8,132.5,151.4,135.6,146.0,138.7,140.6,141.9,135.3,145.2,130.0,148.6,124.8,152.0,119.7,155.5,114.6,159.2,109.7,163.0,104.9,167.0,100.3,171.3,95.9,175.7,91.7,180.3,87.7,185.1,84.0,190.1,80.6,195.3,77.4,200.7,74.5,206.2,71.9,211.8,69.6,217.6,67.7,223.5,66.2,228.9,64.8,235.0,63.7,241.1,62.9,247.3,62.4,253.5,62.1,259.8,62.0,266.0,61.9,272.3,61.9,278.5,61.9,284.8,61.9,291.0,61.9,297.3,61.9,303.6,62.0,309.8,61.9,316.1,61.9,322.3,62.0,328.6,62.0,334.8,62.1,341.1,62.4,347.3,62.8,353.6,63.4,359.8,64.0,366.0],[640.0,236.4,635.3,233.9,630.3,231.3,625.6,228.9,621.0,226.4,616.0,223.8,611.3,221.4,606.6,218.9,601.9,216.5,596.9,213.9,592.3,211.4,587.6,209.0,582.6,206.4,577.9,203.9,573.2,201.5,568.2,198.9,563.6,196.4,558.9,194.0,553.9,191.4,549.2,188.9,544.5,186.5,539.8,184.0,534.9,181.4,530.2,179.0,525.5,176.5,520.5,173.9,515.8,171.4,511.1,169.0,506.2,166.4,501.5,163.9,496.8,161.5,492.1,159.0,487.1,156.4,482.4,154.0,477.8,151.5,472.8,148.9,468.1,146.5,463.4,144.0,458.4,141.4,453.7,139.0,449.1,136.5,444.1,133.9,439.4,131.5,434.7,129.0,430.0,126.6,425.0,124.0,420.4,121.5,415.7,119.1,410.7,116.5,406.0,114.0,401.7,116.2,397.5,118.3,393.2,120.5,389.0,122.6,384.7,124.8,380.5,126.9,376.2,129.1,372.0,131.3,367.7,133.4,363.5,135.6,359.2,137.7,355.0,139.9,350.7,142.1,346.5,144.2,342.2,146.4,338.0,148.5,333.7,150.6,329.4,152.7,325.2,154.7,320.9,156.8,316.6,158.9,312.4,161.0,308.6,162.9,304.3,165.1,300.1,167.2,295.8,169.2,291.5,171.3,287.3,173.4,283.0,175.5,278.8,177.6,274.5,179.8,270.2,181.8,265.9,183.9,261.7,186.0,257.4,188.1,253.1,190.2,248.8,192.3,244.6,194.4,240.3,196.5,236.0,198.7,231.8,200.8,227.5,203.0,223.3,205.2,219.1,207.4,214.9,209.7,210.7,211.9,206.5,214.1,202.3,216.4,198.1,218.6,193.9,220.8,189.7,223.0,185.4,225.1,181.2,227.3,177.0,229.4,172.8,231.7,168.7,234.1,164.6,236.5,160.6,239.1,156.7,241.8,152.8,244.5,149.0,247.4,145.2,250.3,141.6,253.4,138.0,256.5,134.5,259.7,131.0,263.0,127.9,265.9,124.6,269.3,121.3,272.7,118.1,276.3,115.0,279.8,111.9,283.5,108.9,287.2,106.0,291.0,103.2,294.8,100.6,298.8,98.0,302.8,95.6,306.9,93.3,311.0,91.2,315.3,89.2,319.6,87.4,324.0,85.6,328.4,84.1,332.9,82.7,337.4,81.5,342.0,80.5,346.6,79.7,351.3,79.0,356.0]],"B":[[72.0,276.0,75.0,278.5,77.7,280.9,80.7,283.5,83.4,285.8,86.4,288.4,89.1,290.7,92.1,293.3,94.8,295.6,97.8,298.2,100.5,300.5,103.4,303.1,106.4,305.6,109.1,307.9,112.1,310.4,114.9,312.6,118.0,315.0,120.9,317.2,124.1,319.4,127.1,321.4,130.3,323.6,133.4,325.5,136.7,327.5,139.9,329.3,143.3,331.1,146.7,332.9,149.9,334.6,153.4,336.3,156.7,337.9,160.2,339.6,163.4,341.2,167.0,342.8,170.2,344.4,173.8,346.0,177.1,347.6,180.6,349.2,184.1,350.9,187.4,352.4,190.9,354.1,194.2,355.6,197.8,357.2,201.1,358.7,204.6,360.3,207.9,361.8,211.4,363.4,214.6,365.0,218.1,366.7,221.2,368.3,224.6,370.1,228.1,371.8,231.3,373.4,234.8,375.1,238.1,376.7,241.6,378.3,244.9,379.9,248.4,381.5,251.7,383.1,255.2,384.8,258.5,386.3,262.0,388.0],[61.0,330.0,61.2,333.1,61.5,336.0,61.7,339.1,62.0,341.9,62.2,345.0,62.5,347.9,62.8,351.0,63.1,353.8,63.5,356.9,64.0,359.7,64.7,362.7,65.4,365.7,66.2,368.5,67.2,371.4,68.3,374.1,69.5,376.9,70.7,379.5,72.1,382.2,73.5,384.7,75.1,387.4,76.6,389.8,78.3,392.4,80.0,394.7,81.9,397.1,83.9,399.5,85.8,401.6,87.9,403.9,90.0,405.9,92.2,408.1,94.3,410.0,96.7,412.0,98.9,413.8,101.4,415.7,103.7,417.4,106.2,419.3,108.7,421.1,111.0,422.8,113.6,424.5,116.0,426.1,118.5,427.8,121.0,429.4,123.6,431.0,126.0,432.5,128.7,434.1,131.2,435.6,133.9,437.1,136.4,438.5,139.1,440.1,141.8,441.6,144.3,443.0,147.0,444.5,149.6,445.9,152.3,447.4,154.8,448.7,157.5,450.2,160.0,451.6,162.8,453.1,165.3,454.5,168.0,456.0]],"D":[[344.5,110.0,344.5,115.9,344.5,122.1,344.5,127.9,344.6,134.1,344.6,140.0,344.6,146.2,344.6,152.1,344.6,158.2,344.6,164.1,344.6,170.3,344.6,176.2,344.7,182.4,344.7,188.2,344.7,194.4,344.7,200.3,344.7,206.5,344.7,212.4,344.7,218.5,344.7,224.4,344.8,230.6,344.8,236.5,344.8,242.6,344.8,248.5,344.8,254.7,344.8,260.6,344.8,266.8,344.8,272.6,344.9,278.8,344.9,284.7,344.9,290.9,344.9,296.8,344.9,302.9,344.9,308.8,344.9,315.0,344.9,320.9,345.0,327.1,345.0,332.9,345.0,339.1,345.0,345.0],[411.5,80.0,411.5,86.1,411.5,92.6,411.5,98.7,411.4,105.1,411.4,111.3,411.4,117.7,411.4,123.8,411.4,130.3,411.4,136.4,411.4,142.9,411.4,149.0,411.3,155.4,411.3,161.6,411.3,168.0,411.3,174.1,411.3,180.6,411.3,186.7,411.3,193.1,411.3,199.3,411.2,205.7,411.2,211.9,411.2,218.3,411.2,224.4,411.2,230.9,411.2,237.0,411.2,243.4,411.2,249.6,411.1,256.0,411.1,262.1,411.1,268.6,411.1,274.7,411.1,281.2,411.1,287.3,411.1,293.7,411.1,299.9,411.0,306.3,411.0,312.4,411.0,318.9,411.0,325.0]],"E":[[345.5,425.0,345.5,429.5,345.5,434.3,345.5,438.8,345.5,443.3,345.5,448.1,345.5,452.6,345.5,457.1,345.5,461.6,345.5,466.4,345.5,470.9,345.5,475.4,345.5,480.2,345.5,484.7,345.5,489.2,345.5,494.0,345.5,498.5,345.5,503.0,345.5,507.8,345.5,512.3,345.5,516.8,345.5,521.3,345.5,526.1,345.5,530.6,345.5,535.1,345.5,539.9,345.5,544.4,345.5,548.9,345.5,553.7,345.5,558.2,345.5,562.7,345.5,567.2,345.5,572.0,345.5,576.5,345.5,581.0,345.5,585.8,345.5,590.3,345.5,594.8,345.5,599.6,345.5,604.1,345.5,608.6,345.5,613.4,345.5,617.9,345.5,622.4,345.5,626.9,345.5,631.7,345.5,636.2,345.5,640.7,345.5,645.5,345.5,650.0],[454.0,395.0,454.0,399.3,454.0,403.9,454.0,408.2,454.0,412.5,454.0,417.1,454.0,421.4,454.0,425.7,454.0,430.0,454.0,434.6,454.0,438.9,454.0,443.2,454.0,447.7,454.0,452.0,454.0,456.4,454.0,460.9,454.0,465.2,454.0,469.5,454.0,474.1,454.0,478.4,454.0,482.7,454.0,487.0,454.0,491.6,454.0,495.9,454.0,500.2,454.0,504.8,454.0,509.1,454.0,513.4,454.0,518.0,454.0,522.3,454.0,526.6,454.0,530.9,454.0,535.5,454.0,539.8,454.0,544.1,454.0,548.6,454.0,553.0,454.0,557.3,454.0,561.8,454.0,566.1,454.0,570.4,454.0,575.0,454.0,579.3,454.0,583.6,454.0,587.9,454.0,592.5,454.0,596.8,454.0,601.1,454.0,605.7,454.0,610.0]]}};
  const SIZE = 787, MID = [393, 394];
  const STRANDS = 14, PAD = 200;
  const BG = [6 / 255, 7 / 255, 19 / 255]; // #060713

  // ---------- small maths ----------
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const len = a => Math.hypot(a[0], a[1]);
  const unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
  const pairs = f => Array.from({ length: f.length / 2 }, (_, i) => [f[2 * i], f[2 * i + 1]]);
  const rand = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  // Travel curve of a thread's head, and its inverse. The shader uses the same formula.
  const TA = 1.5, TB = 2.4;
  const travel = x => 1 - Math.pow(1 - Math.pow(clamp(x), TA), TB);
  const untravel = p => Math.pow(1 - Math.pow(1 - clamp(p), 1 / TB), 1 / TA);

  const hermite = (p, tp, q, tq, n) => Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / (n + 1), a = t * t, b = a * t;
    return [0, 1].map(k => (2 * b - 3 * a + 1) * p[k] + (b - 2 * a + t) * tp[k] + (3 * a - 2 * b) * q[k] + (b - a) * tq[k]);
  });
  const catmull = (pts, per) => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], d = pts[i + 2] || c;
      out.push(b, ...hermite(b, [(c[0] - a[0]) / 2, (c[1] - a[1]) / 2], c, [(d[0] - b[0]) / 2, (d[1] - b[1]) / 2], per));
    }
    return out;
  };

  // ---------- thread paths ----------
  const faces = {};
  for (const k in LOGO.faces) faces[k] = LOGO.faces[k].map(pairs);
  const strandOf = (k, v) => faces[k][0].map((p, i) => mix2(p, faces[k][1][i], v));

  // Painter's order, plus brightness at the start and end of each face.
  const LAYER = { lead: 0, D: 1, E: 1, B: 2, F: 3, A: 4, G: 5, C: 6 };
  const SHADE = { lead: [1, 1], D: [.76, .88], E: [.78, .94], B: [.94, .76], F: [.78, .94], A: [.95, 1], G: [1, .97], C: [.95, 1] };

  const LEAD = [[-2900, 380], [-2200, 640], [-1560, 330], [-960, 590], [-470, 400], [-150, 470]];

  function leadCentre(first) {
    const base = catmull(LEAD, 26), end = LEAD[LEAD.length - 1];
    const s = strandOf(first, .5), dir = unit(sub(s[2], s[0]));
    const m = first === 'C' ? 330 : 190;
    return [...base, end, ...hermite(end, [170, 60], s[0], [dir[0] * m, dir[1] * m], 34)];
  }

  function track(chain, v) {
    const pts = []; pts.branch = {}; pts.late = {}; chain.span = [];
    const add = (p, face, u) => pts.push({ p, layer: LAYER[face], shade: lerp(SHADE[face][0], SHADE[face][1], u), lead: face === 'lead' });
    if (chain.lead) {
      const c = leadCentre(chain.faces[0]);
      const s = strandOf(chain.faces[0], v)[0], m = strandOf(chain.faces[0], .5)[0];
      c.forEach((p, i) => {
        const t = unit(sub(c[Math.min(i + 1, c.length - 1)], c[Math.max(i - 1, 0)]));
        const o = (v - .5) * 46 * Math.cos(i * .085 + .6), w = smooth(.8, 1, i / c.length);
        add([p[0] + lerp(-t[1] * o, s[0] - m[0], w), p[1] + lerp(t[0] * o, s[1] - m[1], w)], 'lead', 0);
      });
    }
    chain.faces.forEach((f, k) => {
      const s = strandOf(f, v);
      if (f === 'B' || f === 'F') { // turning out of sight: slip behind the last face where both run side by side
        const from = chain.span[k - 1], y = s[0][1];
        let j = from[1];
        while (j > from[0] + 1 && Math.sign(pts[j].p[1] - y) === Math.sign(pts[from[1]].p[1] - y)) j--;
        while (j > from[0] + 1 && len(sub(pts[j].p, s[0])) < 55) j--;
        pts.branch[pts.length] = j;
        pts.late[j + 1] = 220; // the sliver past the fold fills in after the thread has turned
        const a = unit(sub(pts[j].p, pts[j - 1].p)), b = unit(sub(s[2], s[0])), m = len(sub(s[0], pts[j].p));
        add(pts[j].p, f, 0);
        hermite(pts[j].p, [a[0] * m, a[1] * m], s[0], [b[0] * m, b[1] * m], 10).forEach(p => add(p, f, 0));
      } else if (k) {
        const a = strandOf(chain.faces[k - 1], v), n = a.length, ta = unit(sub(a[n - 1], a[n - 4])), tb = unit(sub(s[2], s[0]));
        const m = Math.max(30, len(sub(s[0], a[n - 1])) * 1.1);
        hermite(a[n - 1], [ta[0] * m, ta[1] * m], s[0], [tb[0] * m, tb[1] * m], 14).forEach(p => add(p, f, 0));
      }
      if (k === 0) pts.start = pts.length;
      s.forEach((p, i) => add(p, f, i / (s.length - 1)));
      chain.span[k] = [pts.length - s.length, pts.length - 1];
    });
    pts.start ??= 0;
    return pts;
  }

  // The S is two long ribbons sharing one incoming thread; the stem drops in behind.
  const CHAINS = [
    { faces: ['C', 'A', 'B'], lead: true, first: 0, from: 1.0, to: 2.15, dur: 2.7, durFirst: 2.9 },
    { faces: ['G', 'F'], lead: true, first: .75, from: 1.25, to: 2.4, dur: 2.5, durFirst: 2.5 },
    { faces: ['D', 'E'], lead: false, first: 2.35, from: 2.5, to: 3.35, dur: 1.45, durFirst: 1.5 },
  ];
  const STRIDE = 22;

  function build(leftEdge) {
    const verts = [], segs = [];
    let end = 0;
    CHAINS.forEach((ch, ci) => {
      const centre = track(ch, .5), lead = Math.floor(STRANDS / 2);
      const rails = [track(ch, 0), track(ch, 1)];
      for (let i = 0; i < STRANDS; i++) {
        const v = (i + .5) / STRANDS, tr = track(ch, v), n = tr.length, id = ci * 40 + i;
        const S = [0], wait = [0]; // arc length, and how much later than that a point is revealed
        for (let j = 1; j < n; j++) { const q = tr.branch[j] ?? j - 1; S.push(S[q] + len(sub(tr[j].p, tr[q].p))); wait.push(j in tr.branch ? 0 : tr.late[j] || wait[q]); }
        const total = Math.max(...S.map((x, j) => x + wait[j])) + 6, isLead = i === lead;
        // Threads follow the leader from the centre outwards, slightly shuffled.
        const order = clamp(Math.abs(v - .5) * 1.5 + rand(id) * .25);
        const delay = isLead ? ch.first : lerp(ch.from, ch.to, order);
        const dur = isLead ? ch.durFirst : ch.dur;
        const from = !ch.lead ? 0 : S[Math.max(0, tr.findIndex(q => q.p[0] > leftEdge) - 1)];
        const length = total - S[tr.start], tEnd = delay + dur;
        end = Math.max(end, tEnd);
        const base = verts.length / STRIDE;
        for (let j = 0; j < n; j++) {
          const opens = !j || j in tr.branch, closes = j === n - 1 || (j + 1) in tr.branch;
          const p = tr[j].p, a = opens ? null : unit(sub(p, tr[j - 1].p)), b = closes ? null : unit(sub(tr[j + 1].p, p));
          const t1 = a || b, t2 = b || a, t = unit([t1[0] + t2[0], t1[1] + t2[1]]);
          const g = sub(rails[1][j].p, rails[0][j].p);
          const gap = Math.abs(g[0] * t[1] - g[1] * t[0]) / STRANDS;
          const half = tr[j].lead ? 3.3 : clamp(gap * .54, .55, 4.6);
          // At a sharp corner the strand edge follows the ribbon's own mitre, so neighbours stay flush.
          const corner = !tr[j].lead && t1[0] * t2[0] + t1[1] * t2[1] < .95;
          const flip = g[0] * -t[1] + g[1] * t[0] < 0 ? -1 : 1;
          const cross = corner ? [g[0] * flip * .54 / STRANDS, g[1] * flip * .54 / STRANDS] : [-t[1] * half, t[0] * half];
          const arr = delay + dur * untravel((S[j] - from) / (total - from));
          const flow = tr[j].lead ? 1 - smooth(S[tr.start] - 420, S[tr.start], S[j]) : 0;
          for (const side of [-1, 1])
            verts.push(p[0], p[1], centre[j].p[0], centre[j].p[1], t[0], t[1], S[j], arr, side, half, wait[j], rand(id + .5),
              delay, dur, from, total, length, tr[j].shade, flow, tEnd, cross[0], cross[1]);
          if (!opens) { const k = base + j * 2; segs.push([tr[j].layer, id, k - 2]); }
        }
      }
    });
    segs.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
    const idx = new Uint32Array(segs.length * 6);
    segs.forEach(([, , k], i) => idx.set([k, k + 1, k + 2, k + 1, k + 3, k + 2], i * 6));
    return { verts: new Float32Array(verts), idx, end };
  }

  // ---------- shaders ----------
  const VERT = `#version 300 es
  precision highp float;
  layout(location=0) in vec4 aPos;   // strand position, ribbon centre position
  layout(location=1) in vec4 aDir;   // tangent, arc length, arrival time
  layout(location=2) in vec4 aShape; // side, half width, reveal delay, seed
  layout(location=3) in vec4 aTime;  // delay, duration, start, total
  layout(location=4) in vec4 aLook;  // length, shade, flow, end time
  layout(location=5) in vec2 aCross; // settled edge offset
  uniform vec2 uView; uniform vec3 uCam; uniform float uT;
  uniform vec4 uPluck[6]; uniform vec2 uPull[6];
  out float vC, vS, vHead, vLen, vShade, vHalf, vGate, vSeed;
  out vec2 vRest, vN;
  float travel(float x){ return 1. - pow(1. - pow(clamp(x,0.,1.), ${TA.toFixed(1)}), ${TB.toFixed(1)}); }
  float slack(float s, float age, float calm){
    float ph = aShape.w * 6.283;
    float a = max(age, 0.);
    float loose = exp(-a * 2.1) * calm;
    float d = loose * (30. * sin(s * .0105 + ph + a * 2.2) + 11. * sin(s * .021 - ph * 2. + a * 3.4));
    d += exp(-a * 2.6) * calm * 2.6 * sin(s * .055 + ph) * cos(a * 26.);          // string settling
    d += aLook.z * (20. * sin(s * .0052 - uT * 1.9) + 9. * sin(s * .012 + ph - uT * 2.6)); // loose lead-in
    return d;
  }
  void main(){
    vec2 T = aDir.xy, N = vec2(-T.y, T.x);
    float s = aDir.z, age = uT - aDir.w;
    float calm = 1. - smoothstep(aLook.w - .1, aLook.w + .8, uT);
    float spread = 1. - pow(1. - clamp(age / 1.15, 0., 1.), 3.);
    spread = mix(spread, 1., aLook.z);
    vec2 p = mix(aPos.zw, aPos.xy, spread);
    float d = slack(s, age, calm), e = 6.;
    float slope = (slack(s + e, age, calm) - d) / e;
    p += N * d;
    for (int i = 0; i < 6; i++) {
      vec4 k = uPluck[i]; float dt = uT - k.z;
      if (k.w == 0. || dt < 0. || dt > 2.) continue;
      vec2 q = aPos.xy - k.xy;
      float g = exp(-dot(q, q) / 7000.) * k.w * exp(-dt * 3.6);
      p += N * dot(N, uPull[i]) * g * cos(dt * 24. + aShape.w * 1.4) * smoothstep(0., .06, dt);
    }
    vec2 T2 = normalize(T + N * slope), N2 = vec2(-T2.y, T2.x);
    float h = mix(3.3, aShape.y, spread * smoothstep(0., .9, age));
    float wide = h * 1.7;
    float set = spread * smoothstep(0., .9, age);
    p += aShape.x * mix(N2 * wide, aCross * 1.7 + (N2 - N) * wide, set);
    vRest = aPos.xy + aShape.x * aCross * 1.7;
    vC = aShape.x * 1.7; vS = s + aShape.z; vHalf = h; vN = N2; vSeed = aShape.w;
    vHead = aTime.z + (aTime.w - aTime.z) * travel((uT - aTime.x) / aTime.y);
    if (uT < aTime.x) vHead = -1.;
    vLen = aLook.x; vShade = aLook.y;
    vGate = smoothstep(aLook.w - .45, aLook.w + .35, uT);
    vec2 c = (p - uCam.xy) * uCam.z / uView * 2.;
    gl_Position = vec4(c.x, -c.y, 0., 1.);
  }`;

  const FRAG = `#version 300 es
  precision highp float;
  in float vC, vS, vHead, vLen, vShade, vHalf, vGate, vSeed;
  in vec2 vRest, vN;
  uniform sampler2D uMask, uDist; uniform float uPx, uSweep;
  out vec4 o;
  float hash(float n){ return fract(sin(n * 91.345) * 47453.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); float n = i.x + i.y * 57.;
    return mix(mix(hash(n), hash(n+1.), f.x), mix(hash(n+57.), hash(n+58.), f.x), f.y);
  }
  void main(){
    float ahead = vHead - vS, behind = vS - (vHead - vLen);
    if (ahead < 0. || behind < 0.) discard;
    float m = vS - vHead + vSeed * 400.;                 // travels with the yarn, not the page
    float tip = sqrt(clamp(min(ahead / 16., (behind + 2.) / 8.), 0., 1.));
    float c = vC / max(tip, .02), ac = abs(c);
    // two-ply twist
    float wrap = asin(clamp(c, -1., 1.)) / 3.1416;
    float ph = m / 10.5 + wrap * .95;
    float ply = abs(sin(3.1416 * ph));
    float detail = smoothstep(.55, 1.5, uPx) ;            // twist fades out before it can alias
    float body = 1. - .1 * (1. - ply) * detail;
    float aa = max(fwidth(vC), .001);
    float alpha = smoothstep(body + aa * .5, body - aa * .5, ac);
    // cylinder light from the upper left
    float cc = clamp(c / body, -1., 1.), nz = sqrt(1. - cc * cc);
    vec3 n = vec3(vN * cc, nz);
    float lit = clamp(dot(n, normalize(vec3(-.38, -.62, .8))), 0., 1.);
    float groove = mix(.94, mix(mix(.74, .5, smoothstep(2., 5., uPx)), 1., smoothstep(0., .55, ply)), detail);
    float close = smoothstep(2.2, 6., uPx);
    float fibre = noise(vec2(m * .55 + c * 2.2, c * 7. - m * .9 + vSeed * 50.));
    float light = mix(.52, 1.26, pow(lit, .8)) * groove * mix(1., mix(.74, 1.12, fibre), close);
    light *= vShade;
    // stray fibres, only visible up close
    float hair = 0.;
    for (int k = 0; k < 3; k++) {
      float fk = float(k), y = .9 + .75 * noise(vec2(m * (.10 + .04 * fk) + fk * 31., fk + step(0., c) * 9.));
      hair += smoothstep(.05 + aa, .0, abs(ac - y)) * step(.95, ac) * noise(vec2(m * .07 + fk * 17., 3.));
    }
    hair *= close * .42 * step(ac, 1.7);
    // a single glint once the weave is taut
    float x = (vRest.x + vRest.y * .55 - uSweep) / 95.;
    light += exp(-x * x) * .34 * nz * vShade;
    vec3 col = mix(vec3(.34, .37, .52), vec3(1.), clamp(light, 0., 1.));
    alpha = max(alpha, hair);
    if (vGate > 0.) {                                     // loose ends draw in to the logo's exact edge
      float far = texture(uDist, (vRest + ${PAD}.) / ${SIZE + 2 * PAD}.).r * 255.;
      float allow = 190. * pow(1. - vGate, 1.5), keep = 1. - smoothstep(allow - 2., allow, far);
      float inside = texture(uMask, (vRest + 8.) / ${(SIZE + 16).toFixed(1)}).a;
      alpha *= max(inside, allow > 2. ? keep : 0.);
    }
    o = vec4(col * alpha, alpha);
  }`;

  function program(gl) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return p;
  }

  function maskCanvas(size) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const x = c.getContext('2d'), k = size / (SIZE + 16);
    x.setTransform(k, 0, 0, k, 8 * k, 8 * k);
    x.beginPath(); pairs(LOGO.poly).forEach(p => x.lineTo(p[0], p[1])); x.closePath(); x.fill();
    return c;
  }

  // Coarse distance to the outline, used only while loose ends are being drawn in.
  function distances(size) {
    const pts = pairs(LOGO.poly), out = new Uint8Array(size * size);
    for (let i = 0; i < out.length; i++) {
      const x = ((i % size) + .5) / size * (SIZE + 2 * PAD) - PAD, y = (Math.floor(i / size) + .5) / size * (SIZE + 2 * PAD) - PAD;
      let best = 1e9;
      for (let j = 0, k = pts.length - 1; j < pts.length; k = j++) {
        const a = pts[k], bx = pts[j][0] - a[0], by = pts[j][1] - a[1], ax = x - a[0], ay = y - a[1];
        const u = Math.min(1, Math.max(0, (ax * bx + ay * by) / (bx * bx + by * by || 1)));
        best = Math.min(best, (ax - u * bx) ** 2 + (ay - u * by) ** 2);
      }
      out[i] = Math.min(255, Math.sqrt(best));
    }
    return out;
  }

  function flatLogo(el) { // no WebGL2: show the plain mark
    const pts = pairs(LOGO.poly).map(p => p.join()).join(' ');
    el.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 787 787" style="position:absolute;inset:0;margin:auto;height:min(56%,72vw)" role="img" aria-label="Sutra"><polygon fill="#fff" points="${pts}"/></svg>`);
    return el.lastElementChild;
  }

  // ---------- player ----------
  function mount(el, opts = {}) {
    const speed = opts.speed || 1;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let completed = false;
    const complete = () => {
      if (completed) return; completed = true;
      opts.onComplete?.();
      el.dispatchEvent(new CustomEvent('sutra:complete', { bubbles: true }));
    };
    const canvas = document.createElement('canvas');
    canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Sutra');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });
    if (!gl) {
      const svg = flatLogo(el); queueMicrotask(complete);
      return { replay() {}, skip() {}, seek() {}, destroy() { svg.remove(); } };
    }
    el.appendChild(canvas);

    let W, H, scale, geo, U, T_END, t = 0, last = 0, raf = 0, playing = false;
    const plucks = new Float32Array(24), pulls = new Float32Array(12);
    let slot = 0, lastPluck = -1;

    function setup() {
      const prog = program(gl); gl.useProgram(prog);
      U = {}; for (const n of ['uView', 'uCam', 'uT', 'uPluck', 'uPull', 'uMask', 'uDist', 'uPx', 'uSweep']) U[n] = gl.getUniformLocation(prog, n);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      for (let i = 0; i < 6; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, i < 5 ? 4 : 2, gl.FLOAT, false, STRIDE * 4, i * 16); }
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, maskCanvas(2048));
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 160, 160, 0, gl.RED, gl.UNSIGNED_BYTE, distances(160));
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.uniform1i(U.uMask, 0); gl.uniform1i(U.uDist, 1);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0); // the page behind supplies the background
    }
    function upload() {
      geo = build(Math.max(-2600, MID[0] - W / 2 / scale - 60));
      T_END = geo.end + 1.5;
      gl.bufferData(gl.ARRAY_BUFFER, geo.verts, gl.STATIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.idx, gl.STATIC_DRAW);
    }
    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      W = w; H = h; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      scale = Math.min(H * .56, W * .72) / SIZE;
      upload(); draw();
    }
    function draw() {
      if (!geo) return;
      const dpr = canvas.width / W;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.uView, W, H); gl.uniform3f(U.uCam, ...MID, scale); // fixed camera
      gl.uniform1f(U.uT, t);
      gl.uniform1f(U.uPx, scale * dpr);
      gl.uniform1f(U.uSweep, lerp(-350, 1650, smooth(geo.end - .1, geo.end + 1.5, t)));
      gl.uniform4fv(U.uPluck, plucks); gl.uniform2fv(U.uPull, pulls);
      gl.drawElements(gl.TRIANGLES, geo.idx.length, gl.UNSIGNED_INT, 0);
    }
    function frame(now) {
      raf = 0; if (!playing) return;
      t += Math.min(.05, (now - last) / 1000) * (t < T_END ? speed : 1); last = now;
      draw();
      if (t >= geo.end + .6) complete();
      if (t < T_END || t < lastPluck + 2) raf = requestAnimationFrame(frame); else playing = false; // sleep when still
    }
    function run() { if (!playing) { playing = true; last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop() { playing = false; cancelAnimationFrame(raf); raf = 0; }

    // Once woven, the threads can be plucked.
    let px = null;
    function move(e) {
      const r = canvas.getBoundingClientRect();
      const p = [(e.clientX - r.left - W / 2) / scale + MID[0], (e.clientY - r.top - H / 2) / scale + MID[1]];
      const v = px ? sub(p, px) : [0, 0]; px = p;
      if (still || !geo || t < T_END || len(v) < 3 || (lastPluck > 0 && t - lastPluck < .07 && playing)) return;
      if (p[0] < -40 || p[0] > 830 || p[1] < -40 || p[1] > 830) return;
      plucks.set([p[0], p[1], t, Math.min(9, len(v) * .35)], slot * 4); pulls.set(unit(v), slot * 2);
      slot = (slot + 1) % 6; lastPluck = t; run();
    }

    const ro = new ResizeObserver(resize);
    const lost = e => { e.preventDefault(); stop(); };
    const restored = () => { setup(); resize(); run(); };
    const api = {
      replay() { stop(); plucks.fill(0); lastPluck = -1; completed = false; t = 0; run(); },
      skip() { if (t < T_END) { t = Math.max(t, geo.end + .6); run(); } },
      seek(x) { stop(); t = x; draw(); },
      get time() { return t; }, get duration() { return T_END; },
      destroy() {
        stop(); ro.disconnect(); el.removeEventListener('pointermove', move);
        canvas.removeEventListener('webglcontextlost', lost); canvas.removeEventListener('webglcontextrestored', restored);
        gl.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove();
      },
    };
    setup(); resize(); ro.observe(el);
    el.addEventListener('pointermove', move);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    if (still) { t = T_END; draw(); queueMicrotask(complete); } else run();
    return api;
  }

  window.SutraIntro = { mount };
})();
