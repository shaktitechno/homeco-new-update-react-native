import { NavigationContainerRef, CommonActions } from '@react-navigation/native';
import {createRef} from 'react';

export const navigationRef = createRef<NavigationContainerRef<Record<string, any>>>();

export function navigateHandle(name, params) {
  navigationRef.current?.navigate(name, params);
}


export function resetHandler() {
    navigationRef.current?.dispatch(
        CommonActions.navigate({
            name: 'home', 
          }))
}