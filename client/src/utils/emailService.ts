
/**
 * Email Service Utility
 * 
 * 用于处理表单数据的收集与发送。
 * 集成了 EmailJS 服务。
 */

import emailjs from '@emailjs/browser';

export interface EmailData {
  [key: string]: any;
}

/**
 * 将 FormData 转换为普通对象，处理多选框等情况
 */
export const formDataToObject = (formData: FormData): EmailData => {
  const data: EmailData = {};
  
  // 临时存储多选值
  const multiValues: Record<string, string[]> = {};

  formData.forEach((value, key) => {
    const valStr = value.toString();
    
    // 如果 key 已经存在，说明是多选框 (如 checkbox)
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      if (!multiValues[key]) {
        // 如果是第一次发现重复，将之前的值和当前值放入数组
        multiValues[key] = [data[key], valStr];
        data[key] = multiValues[key]; // 引用数组
      } else {
        multiValues[key].push(valStr);
      }
    } else {
      data[key] = valStr;
    }
  });

  // 对于多选值，将其转换为逗号分隔的字符串，方便邮件阅读
  Object.keys(multiValues).forEach(key => {
    data[key] = multiValues[key].join(', ');
  });

  return data;
};

/**
 * 发送邮件给管理员
 */
export const sendToAdminEmail = async (formName: string, data: EmailData): Promise<boolean> => {
  
  // EmailJS 配置信息
  const SERVICE_ID = 'service_vc55c6m';
  const TEMPLATE_ID = 'template_ssjdxbt';
  const PUBLIC_KEY = 'd1Q_wzKr8hcCqgAY4';

  try {
    console.log(`📧 [发送中] 表单: ${formName}`, data);

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        form_name: formName, // 对应邮件模板中的 {{form_name}}
        ...data              // 对应邮件模板中的 {{fullName}}, {{phone}} 等字段
      },
      PUBLIC_KEY
    );

    if (response.status === 200) {
      console.log('✅ Email sent successfully!', response);
      return true;
    } else {
      console.error('❌ Email send failed with status:', response.status);
      return false;
    }
  } catch (error) {
    console.error('❌ Email send failed:', error);
    // 在开发环境下，如果发送失败（可能是配额用完或网络问题），可以暂时返回 false 让前端提示
    return false;
  }
};
