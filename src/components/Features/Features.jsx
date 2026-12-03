import{
    MessageCircle,
    Image as ImageIcon,
    Layers,
    Globe,
    ShieldCheck,
    Bookmark,
} from "lucide-react";
import { useLanguage } from "../../Context/context";
import Section from "../Common/Section";

const features = [
    {prefix: "feat1", Icon: MessageCircle},
    {prefix: "feat2", Icon: ImageIcon},
    {prefix: "feat3", Icon: Layers},
    {prefix: "feat4", Icon: Globe},
    {prefix: "feat5", Icon: ShieldCheck},
    {prefix: "feat6", Icon: Bookmark},
];

function Features() {
    const { t } = useLanguage();

    return (
        <Section title={t("featTitle")} subtitle={t("featSub")}>
            <div className="cards">
                {features.map(({ prefix, Icon }) => (
                    <div key={prefix} className="card">
                        <div className="card__icon">
                            <Icon size={24} aria-hidden="true" />
                        </div>
                        <h3 className="card__title">{t(`${prefix}Title`)}</h3>
                        <p className="card__desc">{t(`${prefix}Desc`)}</p>
        
                    </div>
                ))}
            </div>
        </Section>
    );
}

export default Features;