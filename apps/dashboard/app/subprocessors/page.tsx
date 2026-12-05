import type {Metadata} from 'next';
import PolicyPage from '../policy-page';
import {policies} from '../../lib/policies';
export const metadata:Metadata={title:policies['subprocessors'].title+' | chromatic',description:policies['subprocessors'].description};
export default function Page(){return <PolicyPage kind="subprocessors"/>;}
