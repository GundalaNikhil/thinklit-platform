import type { Schema, Struct } from '@strapi/strapi';

export interface SharedAnimationBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_animation_blocks';
  info: {
    displayName: 'animation_block';
  };
  attributes: {
    animation_code: Schema.Attribute.RichText;
  };
}

export interface SharedCodeExample extends Struct.ComponentSchema {
  collectionName: 'components_shared_code_examples';
  info: {
    displayName: 'code_example';
    icon: 'code';
  };
  attributes: {
    code: Schema.Attribute.RichText;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuiz extends Struct.ComponentSchema {
  collectionName: 'components_shared_quizzes';
  info: {
    displayName: 'quiz';
    icon: 'lightbulb';
  };
  attributes: {
    correct_answer: Schema.Attribute.String;
    explanation: Schema.Attribute.RichText;
    options: Schema.Attribute.JSON;
    question: Schema.Attribute.String;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.animation-block': SharedAnimationBlock;
      'shared.code-example': SharedCodeExample;
      'shared.media': SharedMedia;
      'shared.quiz': SharedQuiz;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
