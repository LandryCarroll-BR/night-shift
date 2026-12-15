import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type HomePageDocumentDataSlicesSlice = LandingHeroSlice | PromoSlice | EventsAndFeaturesSlice | ReviewsSlice | ContactSlice

/**
 * Content for Home Page documents
 */
interface HomePageDocumentData {
	/**
	 * Slice Zone field in *Home Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomePageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Home Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: home_page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Home Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: home_page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Home Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Home Page document from Prismic
 *
 * - **API ID**: `home_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomePageDocumentData>, "home_page", Lang>;

/**
 * Content for Review documents
 */
interface ReviewDocumentData {
	/**
	 * Quote field in *Review*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: review.quote
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	quote: prismic.KeyTextField;
	
	/**
	 * Attribution field in *Review*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: review.attribution
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	attribution: prismic.KeyTextField;
}

/**
 * Review document from Prismic
 *
 * - **API ID**: `review`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ReviewDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ReviewDocumentData>, "review", Lang>;

/**
 * Item in *Site Settings → Navigation*
 */
export interface SiteSettingsDocumentDataNavigationItem {
	/**
	 * Link field in *Site Settings → Navigation*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.navigation[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Site Settings → Footer Navigation*
 */
export interface SiteSettingsDocumentDataFooterNavigationItem {
	/**
	 * Link field in *Site Settings → Footer Navigation*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.footer_navigation[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Site Settings → Social Links*
 */
export interface SiteSettingsDocumentDataSocialLinksItem {
	/**
	 * Platform field in *Site Settings → Social Links*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.social_links[].platform
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	platform: prismic.SelectField<"Facebook" | "YouTube" | "Instagram" | "TikTok">;
	
	/**
	 * Link field in *Site Settings → Social Links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.social_links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Site Settings documents
 */
interface SiteSettingsDocumentData {
	/**
	 * Brand field in *Site Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.brand
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	brand: prismic.KeyTextField;
	
	/**
	 * Footer Text field in *Site Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.footer_text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	footer_text: prismic.KeyTextField;
	
	/**
	 * Social field in *Site Settings*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.social
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	social: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Navigation field in *Site Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.navigation[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	navigation: prismic.GroupField<Simplify<SiteSettingsDocumentDataNavigationItem>>;
	
	/**
	 * Footer Navigation field in *Site Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.footer_navigation[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	footer_navigation: prismic.GroupField<Simplify<SiteSettingsDocumentDataFooterNavigationItem>>;
	
	/**
	 * Social Links field in *Site Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.social_links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	social_links: prismic.GroupField<Simplify<SiteSettingsDocumentDataSocialLinksItem>>;
}

/**
 * Site Settings document from Prismic
 *
 * - **API ID**: `site_settings`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SiteSettingsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SiteSettingsDocumentData>, "site_settings", Lang>;

export type AllDocumentTypes = HomePageDocument | ReviewDocument | SiteSettingsDocument;

/**
 * Primary content in *Contact → Default → Primary*
 */
export interface ContactSliceDefaultPrimary {
	/**
	 * Title field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Description field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Action field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Contact Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ContactSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Contact*
 */
type ContactSliceVariation = ContactSliceDefault

/**
 * Contact Shared Slice
 *
 * - **API ID**: `contact`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactSlice = prismic.SharedSlice<"contact", ContactSliceVariation>;

/**
 * Item in *Events and Features → Default → Primary → Events*
 */
export interface EventsAndFeaturesSliceDefaultPrimaryEventsItem {
	/**
	 * Title field in *Events and Features → Default → Primary → Events*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_and_features.default.primary.events[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Image field in *Events and Features → Default → Primary → Events*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_and_features.default.primary.events[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Item in *Events and Features → Default → Primary → Features*
 */
export interface EventsAndFeaturesSliceDefaultPrimaryFeaturesItem {
	/**
	 * Text field in *Events and Features → Default → Primary → Features*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_and_features.default.primary.features[].text
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	text: prismic.KeyTextField;
	
	/**
	 * Icon field in *Events and Features → Default → Primary → Features*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_and_features.default.primary.features[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	icon: prismic.SelectField<"Heart" | "Music" | "Sparkles" | "Flight">;
}

/**
 * Primary content in *Events and Features → Default → Primary*
 */
export interface EventsAndFeaturesSliceDefaultPrimary {
	/**
	 * Title field in *Events and Features → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_and_features.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Events field in *Events and Features → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_and_features.default.primary.events[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	events: prismic.GroupField<Simplify<EventsAndFeaturesSliceDefaultPrimaryEventsItem>>;
	
	/**
	 * Features field in *Events and Features → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: events_and_features.default.primary.features[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	features: prismic.GroupField<Simplify<EventsAndFeaturesSliceDefaultPrimaryFeaturesItem>>;
}

/**
 * Default variation for Events and Features Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EventsAndFeaturesSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EventsAndFeaturesSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Events and Features*
 */
type EventsAndFeaturesSliceVariation = EventsAndFeaturesSliceDefault

/**
 * Events and Features Shared Slice
 *
 * - **API ID**: `events_and_features`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EventsAndFeaturesSlice = prismic.SharedSlice<"events_and_features", EventsAndFeaturesSliceVariation>;

/**
 * Primary content in *HeroSection → Default → Primary*
 */
export interface HeroSectionSliceDefaultPrimary {
	/**
	 * Heading field in *HeroSection → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero_section.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *HeroSection → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero_section.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Links field in *HeroSection → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero_section.default.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Video field in *HeroSection → Default → Primary*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero_section.default.primary.video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	video: prismic.LinkToMediaField<prismic.FieldState, never>;
}

/**
 * Default variation for HeroSection Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSectionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSectionSliceDefaultPrimary>, never>;

/**
 * Slice variation for *HeroSection*
 */
type HeroSectionSliceVariation = HeroSectionSliceDefault

/**
 * HeroSection Shared Slice
 *
 * - **API ID**: `hero_section`
 * - **Description**: HeroSection
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSectionSlice = prismic.SharedSlice<"hero_section", HeroSectionSliceVariation>;

/**
 * Primary content in *Landing Hero → Default → Primary*
 */
export interface LandingHeroSliceDefaultPrimary {
	/**
	 * Title field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Video field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.video
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	video: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Poster field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.poster
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	poster: prismic.ImageField<never>;
	
	/**
	 * Aside Image field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.aside_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	aside_image: prismic.ImageField<never>;
	
	/**
	 * Description field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Tagline field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.tagline
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	tagline: prismic.RichTextField;
	
	/**
	 * Social field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.social
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	social: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Primary Action field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.primary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary Action field in *Landing Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing_hero.default.primary.secondary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Landing Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LandingHeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<LandingHeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Landing Hero*
 */
type LandingHeroSliceVariation = LandingHeroSliceDefault

/**
 * Landing Hero Shared Slice
 *
 * - **API ID**: `landing_hero`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LandingHeroSlice = prismic.SharedSlice<"landing_hero", LandingHeroSliceVariation>;

/**
 * Primary content in *Promo → Default → Primary*
 */
export interface PromoSliceDefaultPrimary {
	/**
	 * Title field in *Promo → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: promo.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Description field in *Promo → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: promo.default.primary.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Action field in *Promo → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: promo.default.primary.action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Artwork field in *Promo → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: promo.default.primary.artwork
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	artwork: prismic.KeyTextField;
}

/**
 * Default variation for Promo Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PromoSliceDefault = prismic.SharedSliceVariation<"default", Simplify<PromoSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Promo*
 */
type PromoSliceVariation = PromoSliceDefault

/**
 * Promo Shared Slice
 *
 * - **API ID**: `promo`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type PromoSlice = prismic.SharedSlice<"promo", PromoSliceVariation>;

/**
 * Item in *Reviews → Default → Primary → Review Items*
 */
export interface ReviewsSliceDefaultPrimaryReviewItemsItem {
	/**
	 * Review field in *Reviews → Default → Primary → Review Items*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.default.primary.review_items[].review
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	review: ContentRelationshipFieldWithData<[{"fields":["quote","attribution"],"id":"review"}]>;
}

/**
 * Primary content in *Reviews → Default → Primary*
 */
export interface ReviewsSliceDefaultPrimary {
	/**
	 * Title field in *Reviews → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Description field in *Reviews → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.default.primary.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Review Items field in *Reviews → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.default.primary.review_items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	review_items: prismic.GroupField<Simplify<ReviewsSliceDefaultPrimaryReviewItemsItem>>;
}

/**
 * Default variation for Reviews Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ReviewsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ReviewsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Reviews*
 */
type ReviewsSliceVariation = ReviewsSliceDefault

/**
 * Reviews Shared Slice
 *
 * - **API ID**: `reviews`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ReviewsSlice = prismic.SharedSlice<"reviews", ReviewsSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			HomePageDocument,
			HomePageDocumentData,
			HomePageDocumentDataSlicesSlice,
			ReviewDocument,
			ReviewDocumentData,
			SiteSettingsDocument,
			SiteSettingsDocumentData,
			SiteSettingsDocumentDataNavigationItem,
			SiteSettingsDocumentDataFooterNavigationItem,
			SiteSettingsDocumentDataSocialLinksItem,
			AllDocumentTypes,
			ContactSlice,
			ContactSliceDefaultPrimary,
			ContactSliceVariation,
			ContactSliceDefault,
			EventsAndFeaturesSlice,
			EventsAndFeaturesSliceDefaultPrimaryEventsItem,
			EventsAndFeaturesSliceDefaultPrimaryFeaturesItem,
			EventsAndFeaturesSliceDefaultPrimary,
			EventsAndFeaturesSliceVariation,
			EventsAndFeaturesSliceDefault,
			HeroSectionSlice,
			HeroSectionSliceDefaultPrimary,
			HeroSectionSliceVariation,
			HeroSectionSliceDefault,
			LandingHeroSlice,
			LandingHeroSliceDefaultPrimary,
			LandingHeroSliceVariation,
			LandingHeroSliceDefault,
			PromoSlice,
			PromoSliceDefaultPrimary,
			PromoSliceVariation,
			PromoSliceDefault,
			ReviewsSlice,
			ReviewsSliceDefaultPrimaryReviewItemsItem,
			ReviewsSliceDefaultPrimary,
			ReviewsSliceVariation,
			ReviewsSliceDefault
		}
	}
}