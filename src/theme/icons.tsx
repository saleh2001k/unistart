// import ImageThree from '@assets/onboarding/ImageThree.svg';
// import ImageTwo from '@assets/onboarding/ImageTwo.svg';
// import VectorIcon from '@assets/onboarding/Vector.svg';
// import type React from 'react';
// import type { SvgProps } from 'react-native-svg';

// const IconsMap = {
//   imageTwo: ImageTwo,
//   imageThree: ImageThree,
//   vectorIcon: VectorIcon,
// };

// export type IconName = keyof typeof IconsMap;

// interface IconProps extends SvgProps {
//   name: IconName;
// }

// export const Icons: React.FC<IconProps> = ({ name, ...props }) => {
//   const IconComponent = IconsMap[name];

//   if (!IconComponent) {
//     // eslint-disable-next-line no-console
//     console.warn(`Icon "${name}" not found`);
//     return null;
//   }

//   return <IconComponent {...props} />;
// };

// // // example of how to use the icons as a component with name prop
// // // <Icons name="search" />
