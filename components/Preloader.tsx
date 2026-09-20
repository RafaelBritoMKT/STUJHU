import Image from 'next/image';
import { assets } from '@/lib/assets';
export default function Preloader() {
    return <div className="preloader" aria-hidden="true"><Image src={assets.logo} width={156} height={87} alt=""/><div className="preloader-line"><span /></div><span className="preloader-dot"/></div>;
}
