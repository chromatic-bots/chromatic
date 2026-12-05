import type {Metadata} from 'next';
import PolicyPage from '../policy-page';
import {policies} from '../../lib/policies';
export const metadata:Metadata={title:policies['acceptable-use'].title+' | chromatic',description:policies['acceptable-use'].description};
export default function Page(){return <PolicyPage kind="acceptable-use"/>;}
