import { AlarmClockIcon, type Ludicon, type LudiconProps } from 'ludicons'
import Menu, { MenuPlayfulIcon, type MenuPlayfulIconProps } from 'ludicons/icons/menu-playful'

const icons: Ludicon[] = [AlarmClockIcon, MenuPlayfulIcon, Menu]
const props: LudiconProps & MenuPlayfulIconProps = { size: 20, animate: true, strokeWidth: 1.5 }
icons.map((Icon) => <Icon {...props} />)

// @ts-expect-error Icon sizes must be numeric.
const invalid = <AlarmClockIcon size="24" />
